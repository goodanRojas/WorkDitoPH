<?php

namespace Database\Factories;

use App\Models\EmployerProfile;
use App\Models\EmployerSubscription;
use App\Models\SubscriptionPayment;
use App\Models\SubscriptionPlan;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SubscriptionPayment>
 */
class SubscriptionPaymentFactory extends Factory
{
    protected $model = SubscriptionPayment::class;

    public function definition(): array
    {
        return [
            'employer_id' => EmployerProfile::query()->inRandomOrder()->value('id') ?? EmployerProfile::factory(),
            'employer_subscription_id' => EmployerSubscription::query()->inRandomOrder()->value('id'),
            'subscription_plan_id' => SubscriptionPlan::query()->inRandomOrder()->value('id') ?? SubscriptionPlan::factory(),
            'billing_cycle' => fake()->randomElement(['monthly', 'yearly']),
            'amount' => fake()->randomElement([0, 299, 799, 1499]),
            'currency' => 'PHP',
            'status' => fake()->randomElement(['pending', 'paid', 'failed']),
            'provider' => 'paymongo',
            'provider_checkout_id' => fake()->optional()->uuid(),
            'provider_payment_intent_id' => fake()->optional()->uuid(),
            'provider_payment_id' => fake()->optional()->uuid(),
            'checkout_url' => fake()->optional()->url(),
            'paid_at' => fake()->optional()->dateTimeBetween('-1 month', 'now'),
            'raw_payload' => null,
        ];
    }
}
