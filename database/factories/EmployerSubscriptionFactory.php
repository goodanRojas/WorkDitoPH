<?php

namespace Database\Factories;

use App\Models\EmployerProfile;
use App\Models\EmployerSubscription;
use App\Models\SubscriptionPlan;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<EmployerSubscription>
 */
class EmployerSubscriptionFactory extends Factory
{
    protected $model = EmployerSubscription::class;

    public function definition(): array
    {
        return [
            'employer_id' => EmployerProfile::query()->inRandomOrder()->value('id') ?? EmployerProfile::factory(),
            'subscription_plan_id' => SubscriptionPlan::query()->inRandomOrder()->value('id') ?? SubscriptionPlan::factory(),
            'billing_cycle' => fake()->randomElement(['monthly', 'yearly']),
            'status' => fake()->randomElement(['active', 'expired', 'cancelled', 'pending']),
            'started_at' => fake()->dateTimeBetween('-3 months', 'now'),
            'ends_at' => fake()->boolean(75) ? fake()->dateTimeBetween('now', '+12 months') : null,
            'cancelled_at' => null,
            'payment_provider' => fake()->randomElement(['system', 'paymongo']),
            'metadata' => null,
        ];
    }
}
