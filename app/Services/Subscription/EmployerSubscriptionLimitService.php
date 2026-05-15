<?php

namespace App\Services\Subscription;

use App\Models\EmployerProfile;
use App\Models\EmployerSubscription;
use App\Models\SubscriptionPlan;

class EmployerSubscriptionLimitService
{
    public function getActiveSubscription(EmployerProfile $employer): ?EmployerSubscription
    {
        return $employer->subscriptions()
            ->with('subscriptionPlan')
            ->where('status', 'active')
            ->where(function ($query) {
                $query->whereNull('ends_at')
                    ->orWhere('ends_at', '>=', now());
            })
            ->latest('started_at')
            ->first();
    }

    public function getCurrentPlan(EmployerProfile $employer): ?SubscriptionPlan
    {
        return $this->getActiveSubscription($employer)?->subscriptionPlan
            ?? SubscriptionPlan::query()->where('code', 'free')->first();
    }

    /**
     * @return array<string, int|null>
     */
    public function getUsage(EmployerProfile $employer): array
    {
        $plan = $this->getCurrentPlan($employer);

        return [
            'job_posts_used' => $employer->jobPosts()->whereIn('status', ['pending_approval', 'open', 'paused'])->count(),
            'job_post_limit' => $plan?->job_post_limit,
            'featured_jobs_used' => $employer->jobPosts()->where('is_featured', true)->whereIn('status', ['pending_approval', 'open', 'paused'])->count(),
            'featured_job_limit' => $plan?->featured_job_limit,
            'applicant_views_used' => 0,
            'applicant_view_limit' => $plan?->applicant_view_limit,
        ];
    }

    public function canCreateJobPost(EmployerProfile $employer): bool
    {
        $usage = $this->getUsage($employer);

        return $usage['job_post_limit'] === null || $usage['job_posts_used'] < $usage['job_post_limit'];
    }

    public function canFeatureJobPost(EmployerProfile $employer): bool
    {
        $plan = $this->getCurrentPlan($employer);
        $usage = $this->getUsage($employer);

        return (bool) $plan?->can_feature_jobs
            && ($usage['featured_job_limit'] === null || $usage['featured_jobs_used'] < $usage['featured_job_limit']);
    }

    public function canViewApplicantContacts(EmployerProfile $employer): bool
    {
        return (bool) $this->getCurrentPlan($employer)?->can_view_applicant_contacts;
    }

    public function canAccessAnalytics(EmployerProfile $employer): bool
    {
        $plan = $this->getCurrentPlan($employer);

        return (bool) ($plan?->has_basic_analytics || $plan?->has_advanced_analytics);
    }
}
