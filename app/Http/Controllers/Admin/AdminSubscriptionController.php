<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\EmployerSubscription;
use App\Models\SubscriptionPayment;
use App\Services\Portal\PortalDataService;
use App\Services\Subscription\EmployerSubscriptionService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminSubscriptionController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService,
        protected EmployerSubscriptionService $subscriptionService
    ) {
    }

    public function index(Request $request): Response
    {
        return Inertia::render('Admin/Subscriptions', $this->portalDataService->adminSubscriptions($request));
    }

    public function cancel(EmployerSubscription $employerSubscription): RedirectResponse
    {
        $this->subscriptionService->cancelSubscription($employerSubscription->loadMissing(['employer.user', 'subscriptionPlan']));

        return redirect()
            ->route('admin.subscriptions.index')
            ->with('success', 'Subscription cancelled successfully.');
    }

    public function markPaid(SubscriptionPayment $subscriptionPayment): RedirectResponse
    {
        $this->subscriptionService->markPaymentPaid($subscriptionPayment->loadMissing(['employerSubscription.employer.user', 'subscriptionPlan']), [
            'manually_marked_paid' => true,
            'admin_user_id' => request()->user()->id,
        ]);

        return redirect()
            ->route('admin.subscriptions.index')
            ->with('success', 'Payment marked as paid and subscription activated.');
    }
}
