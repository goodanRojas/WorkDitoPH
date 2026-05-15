<?php

namespace App\Services\Subscription;

use App\Events\EmployerSubscriptionActivated;
use App\Events\EmployerSubscriptionCancelled;
use App\Events\EmployerSubscriptionPaymentFailed;
use App\Models\EmployerProfile;
use App\Models\EmployerSubscription;
use App\Models\SubscriptionPayment;
use App\Models\SubscriptionPlan;
use App\Services\Payments\PayMongoService;
use Illuminate\Support\Facades\DB;

class EmployerSubscriptionService
{
    public function __construct(
        protected EmployerSubscriptionLimitService $limitService,
        protected PayMongoService $payMongoService
    ) {
    }

    /**
     * @return array{subscription: EmployerSubscription, payment: SubscriptionPayment|null, checkout_url: string|null}
     */
    public function startCheckout(
        EmployerProfile $employer,
        SubscriptionPlan $plan,
        string $billingCycle,
        string $successUrl,
        string $failedUrl
    ): array {
        $amount = $billingCycle === 'yearly'
            ? (float) $plan->price_yearly
            : (float) $plan->price_monthly;

        return DB::transaction(function () use ($employer, $plan, $billingCycle, $amount, $successUrl, $failedUrl) {
            $this->cancelPendingSubscriptions($employer);

            $subscription = $employer->subscriptions()->create([
                'subscription_plan_id' => $plan->id,
                'billing_cycle' => $billingCycle,
                'status' => 'pending',
                'payment_provider' => 'paymongo',
                'metadata' => ['sandbox' => app()->environment(['local', 'testing'])],
            ]);

            $payment = $employer->subscriptionPayments()->create([
                'employer_subscription_id' => $subscription->id,
                'subscription_plan_id' => $plan->id,
                'billing_cycle' => $billingCycle,
                'amount' => $amount,
                'currency' => 'PHP',
                'status' => 'pending',
                'provider' => 'paymongo',
            ]);

            $checkout = $this->payMongoService->createCheckout($payment->loadMissing(['employer', 'subscriptionPlan']), $successUrl, $failedUrl);

            $payment->forceFill([
                'provider_checkout_id' => $checkout['provider_checkout_id'],
                'checkout_url' => $checkout['checkout_url'],
                'raw_payload' => $checkout['raw'],
            ])->save();

            $subscription->forceFill([
                'provider_checkout_id' => $checkout['provider_checkout_id'],
                'metadata' => array_merge($subscription->metadata ?? [], [
                    'checkout_url' => $checkout['checkout_url'],
                ]),
            ])->save();

            return [
                'subscription' => $subscription,
                'payment' => $payment,
                'checkout_url' => $checkout['checkout_url'],
            ];
        });
    }

    public function activateFreePlan(EmployerProfile $employer, SubscriptionPlan $plan, string $billingCycle = 'monthly'): EmployerSubscription
    {
        return DB::transaction(function () use ($employer, $plan, $billingCycle) {
            $this->deactivateExistingSubscriptions($employer);

            $subscription = $employer->subscriptions()->create([
                'subscription_plan_id' => $plan->id,
                'billing_cycle' => $billingCycle,
                'status' => 'active',
                'started_at' => now(),
                'ends_at' => null,
                'payment_provider' => 'system',
                'metadata' => ['free_plan' => true],
            ]);

            event(new EmployerSubscriptionActivated($subscription->loadMissing(['employer.user', 'subscriptionPlan']), null));

            return $subscription;
        });
    }

    public function markPaymentPaid(SubscriptionPayment $payment, array $payload = []): EmployerSubscription
    {
        return DB::transaction(function () use ($payment, $payload) {
            $payment->refresh();

            if ($payment->status === 'paid') {
                return $payment->employerSubscription()->with(['employer.user', 'subscriptionPlan'])->firstOrFail();
            }

            $subscription = $payment->employerSubscription()->with(['employer.user', 'subscriptionPlan'])->firstOrFail();

            $this->deactivateExistingSubscriptions($subscription->employer, $subscription->id);

            $payment->forceFill([
                'status' => 'paid',
                'paid_at' => now(),
                'raw_payload' => $payload ?: $payment->raw_payload,
            ])->save();

            $subscription->forceFill([
                'status' => 'active',
                'started_at' => $subscription->started_at ?? now(),
                'ends_at' => $this->resolveEndsAt($subscription->billing_cycle),
                'provider_payment_id' => $payment->provider_payment_id,
                'provider_payment_intent_id' => $payment->provider_payment_intent_id,
            ])->save();

            event(new EmployerSubscriptionActivated($subscription, $payment));

            return $subscription;
        });
    }

    public function markPaymentFailed(SubscriptionPayment $payment, array $payload = []): void
    {
        DB::transaction(function () use ($payment, $payload) {
            $payment->refresh();

            if ($payment->status === 'failed') {
                return;
            }

            $payment->forceFill([
                'status' => 'failed',
                'raw_payload' => $payload ?: $payment->raw_payload,
            ])->save();

            $subscription = $payment->employerSubscription()->with(['employer.user', 'subscriptionPlan'])->first();

            if ($subscription && $subscription->status === 'pending') {
                $subscription->forceFill([
                    'cancelled_at' => now(),
                    'status' => 'cancelled',
                ])->save();

                event(new EmployerSubscriptionPaymentFailed($subscription, $payment));
            }
        });
    }

    public function cancelSubscription(EmployerSubscription $subscription): void
    {
        DB::transaction(function () use ($subscription) {
            $subscription->loadMissing(['employer.user', 'subscriptionPlan']);

            if ($subscription->status === 'cancelled') {
                return;
            }

            $subscription->forceFill([
                'status' => 'cancelled',
                'cancelled_at' => now(),
            ])->save();

            event(new EmployerSubscriptionCancelled($subscription));
        });
    }

    protected function deactivateExistingSubscriptions(EmployerProfile $employer, ?int $exceptId = null): void
    {
        $query = $employer->subscriptions()->whereIn('status', ['active', 'pending']);

        if ($exceptId) {
            $query->whereKeyNot($exceptId);
        }

        $query->get()->each(function (EmployerSubscription $subscription) {
            $subscription->forceFill([
                'status' => $subscription->status === 'active' ? 'expired' : 'cancelled',
                'ends_at' => $subscription->ends_at ?? now(),
                'cancelled_at' => $subscription->status === 'pending' ? now() : $subscription->cancelled_at,
            ])->save();
        });
    }

    protected function cancelPendingSubscriptions(EmployerProfile $employer): void
    {
        $employer->subscriptions()
            ->where('status', 'pending')
            ->get()
            ->each(fn (EmployerSubscription $subscription) => $subscription->forceFill([
                'status' => 'cancelled',
                'cancelled_at' => now(),
            ])->save());
    }

    protected function resolveEndsAt(string $billingCycle)
    {
        return $billingCycle === 'yearly'
            ? now()->addYear()
            : now()->addMonth();
    }
}
