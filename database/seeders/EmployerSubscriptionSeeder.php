<?php

namespace Database\Seeders;

use App\Models\EmployerProfile;
use App\Models\EmployerSubscription;
use App\Models\SubscriptionPlan;
use Illuminate\Database\Seeder;

class EmployerSubscriptionSeeder extends Seeder
{
    /**
     * Seed subscriptions for a subset of employers.
     */
    public function run(): void
    {
        $planIds = SubscriptionPlan::query()->pluck('id', 'code');

        EmployerProfile::query()
            ->take(5)
            ->get()
            ->each(function (EmployerProfile $employer, int $index) use ($planIds) {
                $codes = ['free', 'starter', 'business', 'premium', 'starter'];
                $code = $codes[$index] ?? 'free';

                EmployerSubscription::updateOrCreate(
                    ['employer_id' => $employer->id],
                    [
                        'subscription_plan_id' => $planIds[$code],
                        'billing_cycle' => $code === 'premium' ? 'yearly' : 'monthly',
                        'status' => 'active',
                        'started_at' => now()->subDays(15 + $index),
                        'ends_at' => $code === 'free' ? null : now()->addMonths($code === 'premium' ? 12 : 1),
                        'payment_provider' => $code === 'free' ? 'system' : 'paymongo',
                    ]
                );
            });
    }
}
