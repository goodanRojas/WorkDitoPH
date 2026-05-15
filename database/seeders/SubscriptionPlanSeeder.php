<?php

namespace Database\Seeders;

use App\Models\SubscriptionPlan;
use Illuminate\Database\Seeder;

class SubscriptionPlanSeeder extends Seeder
{
    /**
     * Seed the application's subscription plans.
     */
    public function run(): void
    {
        $plans = [
            [
                'name' => 'Free Plan',
                'code' => 'free',
                'description' => 'Great for getting started with basic hiring.',
                'price_monthly' => 0,
                'price_yearly' => 0,
                'job_post_limit' => 1,
                'featured_job_limit' => 0,
                'applicant_view_limit' => 25,
                'can_feature_jobs' => false,
                'can_view_applicant_contacts' => false,
                'has_basic_analytics' => false,
                'has_advanced_analytics' => false,
                'priority_support' => false,
                'sort_order' => 1,
                'features' => ['1 active job post', 'Basic job post management', 'Limited applicant visibility'],
            ],
            [
                'name' => 'Starter Plan',
                'code' => 'starter',
                'description' => 'For growing local employers with recurring hiring needs.',
                'price_monthly' => 299,
                'price_yearly' => 2990,
                'job_post_limit' => 5,
                'featured_job_limit' => 1,
                'applicant_view_limit' => 200,
                'can_feature_jobs' => true,
                'can_view_applicant_contacts' => true,
                'has_basic_analytics' => true,
                'has_advanced_analytics' => false,
                'priority_support' => false,
                'sort_order' => 2,
                'features' => ['5 active job posts', '1 featured job', 'View applicant contact details', 'Basic employer support'],
            ],
            [
                'name' => 'Business Plan',
                'code' => 'business',
                'description' => 'For employers with frequent monthly hiring and broader visibility needs.',
                'price_monthly' => 799,
                'price_yearly' => 7990,
                'job_post_limit' => 20,
                'featured_job_limit' => 5,
                'applicant_view_limit' => null,
                'can_feature_jobs' => true,
                'can_view_applicant_contacts' => true,
                'has_basic_analytics' => true,
                'has_advanced_analytics' => true,
                'priority_support' => false,
                'sort_order' => 3,
                'features' => ['20 active job posts', '5 featured jobs', 'Applicant contact access', 'Employer analytics', 'Priority visibility'],
            ],
            [
                'name' => 'Premium Plan',
                'code' => 'premium',
                'description' => 'Best for larger teams that need premium visibility and support.',
                'price_monthly' => 1499,
                'price_yearly' => 14990,
                'job_post_limit' => 9999,
                'featured_job_limit' => 15,
                'applicant_view_limit' => null,
                'can_feature_jobs' => true,
                'can_view_applicant_contacts' => true,
                'has_basic_analytics' => true,
                'has_advanced_analytics' => true,
                'priority_support' => true,
                'sort_order' => 4,
                'features' => ['High job-post limit', 'More featured jobs', 'Advanced analytics', 'Priority support', 'Early access employer features'],
            ],
        ];

        foreach ($plans as $plan) {
            SubscriptionPlan::updateOrCreate(['code' => $plan['code']], $plan);
        }
    }
}
