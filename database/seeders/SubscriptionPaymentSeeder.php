<?php

namespace Database\Seeders;

use App\Models\EmployerSubscription;
use App\Models\SubscriptionPayment;
use Illuminate\Database\Seeder;

class SubscriptionPaymentSeeder extends Seeder
{
    public function run(): void
    {
        EmployerSubscription::query()
            ->with('subscriptionPlan')
            ->latest('started_at')
            ->take(5)
            ->get()
            ->each(function (EmployerSubscription $subscription, int $index) {
                $amount = $subscription->billing_cycle === 'yearly'
                    ? (float) ($subscription->subscriptionPlan?->price_yearly ?? 0)
                    : (float) ($subscription->subscriptionPlan?->price_monthly ?? 0);

                SubscriptionPayment::updateOrCreate(
                    ['employer_subscription_id' => $subscription->id],
                    [
                        'employer_id' => $subscription->employer_id,
                        'subscription_plan_id' => $subscription->subscription_plan_id,
                        'billing_cycle' => $subscription->billing_cycle,
                        'amount' => $amount,
                        'currency' => 'PHP',
                        'status' => $amount <= 0 ? 'paid' : ($index % 4 === 0 ? 'pending' : 'paid'),
                        'provider' => $amount <= 0 ? 'system' : 'paymongo',
                        'provider_checkout_id' => $amount <= 0 ? null : 'chk_seed_'.$subscription->id,
                        'provider_payment_id' => $amount <= 0 || $index % 4 === 0 ? null : 'pay_seed_'.$subscription->id,
                        'checkout_url' => $amount <= 0 ? null : 'https://checkout.test/workditoph/'.$subscription->id,
                        'paid_at' => $amount <= 0 || $index % 4 !== 0 ? now()->subDays(5 + $index) : null,
                    ]
                );
            });
    }
}
