<?php

namespace App\Http\Controllers\Employer;

use App\Http\Controllers\Controller;
use App\Models\SubscriptionPayment;
use App\Models\SubscriptionPlan;
use App\Services\Portal\PortalDataService;
use App\Services\Payments\PayMongoService;
use App\Services\Subscription\EmployerSubscriptionService;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class EmployerSubscriptionController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService,
        protected EmployerSubscriptionService $subscriptionService,
        protected PayMongoService $payMongoService
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Employer/Subscription', $this->portalDataService->employerSubscription(request()->user()));
    }

    public function checkout(Request $request, SubscriptionPlan $subscriptionPlan): RedirectResponse|HttpResponse
    {
        $data = $request->validate([
            'billing_cycle' => ['required', 'in:monthly,yearly'],
        ]);

        abort_unless($request->user()->isEmployer(), 403);
        abort_unless($subscriptionPlan->is_active, 404);

        if ((float) $this->resolvePlanPrice($subscriptionPlan, $data['billing_cycle']) <= 0) {
            return $this->activateFreePlan($request, $subscriptionPlan);
        }

        $employer = $request->user()->employerProfile()->firstOrFail();

        $checkout = $this->subscriptionService->startCheckout(
            $employer,
            $subscriptionPlan,
            $data['billing_cycle'],
            route('employer.subscription.success'),
            route('employer.subscription.failed')
        );

        if ($checkout['checkout_url']) {
            return Inertia::location($checkout['checkout_url']);
        }

        return redirect()
            ->route('employer.subscription.index')
            ->with('warning', 'Checkout URL was not returned. Use the local simulation button to continue testing, or check your PayMongo sandbox configuration.');
    }

    public function activateFreePlan(Request $request, SubscriptionPlan $subscriptionPlan): RedirectResponse
    {
        abort_unless($request->user()->isEmployer(), 403);
        abort_unless($subscriptionPlan->is_active, 404);
        abort_if((float) $subscriptionPlan->price_monthly > 0 || (float) $subscriptionPlan->price_yearly > 0, 422);

        $employer = $request->user()->employerProfile()->firstOrFail();

        $this->subscriptionService->activateFreePlan($employer, $subscriptionPlan);

        return redirect()
            ->route('employer.subscription.index')
            ->with('success', 'Free plan activated successfully.');
    }

    public function cancel(Request $request): RedirectResponse
    {
        $subscription = $request->user()->employerProfile()
            ->firstOrFail()
            ->subscriptions()
            ->latest('started_at')
            ->first();

        abort_unless($subscription, 404);

        $this->subscriptionService->cancelSubscription($subscription);

        return redirect()
            ->route('employer.subscription.index')
            ->with('success', 'Subscription cancelled successfully.');
    }

    public function success(Request $request): RedirectResponse
    {
        return redirect()
            ->route('employer.subscription.index')
            ->with('success', 'Your checkout is complete. We will update the subscription once payment is confirmed.');
    }

    public function failed(Request $request): RedirectResponse
    {
        return redirect()
            ->route('employer.subscription.index')
            ->with('error', 'The subscription checkout was not completed.');
    }

    public function simulateSuccess(Request $request, SubscriptionPayment $subscriptionPayment): RedirectResponse
    {
        abort_unless(app()->environment(['local', 'testing']), 404);

        $employer = $request->user()->employerProfile()->firstOrFail();

        abort_unless($subscriptionPayment->employer_id === $employer->id, 403);

        $this->subscriptionService->markPaymentPaid($subscriptionPayment->loadMissing('employerSubscription'), [
            'simulated' => true,
            'actor_user_id' => $request->user()->id,
        ]);

        return redirect()
            ->route('employer.subscription.index')
            ->with('success', 'Sandbox payment simulated successfully.');
    }

    protected function resolvePlanPrice(SubscriptionPlan $plan, string $billingCycle): float
    {
        return $billingCycle === 'yearly'
            ? (float) $plan->price_yearly
            : (float) $plan->price_monthly;
    }
}
