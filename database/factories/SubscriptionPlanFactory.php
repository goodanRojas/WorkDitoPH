<?php

namespace Database\Factories;

use App\Models\SubscriptionPlan;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SubscriptionPlan>
 */
class SubscriptionPlanFactory extends Factory
{
    protected $model = SubscriptionPlan::class;

    public function definition(): array
    {
        return [
            'name' => fake()->unique()->randomElement(['Free Plan', 'Starter Plan', 'Pro Plan', 'Business Plan']),
            'code' => fake()->unique()->slug(2),
            'description' => fake()->sentence(),
            'price_monthly' => fake()->randomElement([0, 299, 799, 1499]),
            'price_yearly' => fake()->randomElement([0, 2990, 7990, 14990]),
            'job_post_limit' => fake()->randomElement([1, 3, 10, 50]),
            'featured_job_limit' => fake()->randomElement([0, 0, 2, 10]),
            'applicant_view_limit' => fake()->randomElement([null, 25, 100, 500]),
            'can_feature_jobs' => fake()->boolean(),
            'can_view_applicant_contacts' => fake()->boolean(),
            'has_basic_analytics' => fake()->boolean(),
            'has_advanced_analytics' => fake()->boolean(),
            'priority_support' => fake()->boolean(),
            'is_active' => true,
            'sort_order' => fake()->numberBetween(1, 10),
            'features' => fake()->randomElements([
                'Limited job posts',
                'Basic applicant viewing',
                'Standard visibility',
                'Applicant management',
                'Basic analytics',
                'Featured job posts',
                'Priority visibility',
                'Advanced applicant filtering',
                'Featured employer badge',
                'Priority support',
            ], fake()->numberBetween(3, 6)),
        ];
    }
}
