<?php

namespace App\Services\Portal;

use App\Models\ApplicantProfile;
use App\Models\AuditLog;
use App\Models\EmployerProfile;
use App\Models\JobApplication;
use App\Models\JobCategory;
use App\Models\JobPost;
use App\Models\Report;
use App\Models\SubscriptionPayment;
use App\Models\EmployerSubscription;
use App\Models\CompanyReview;
use App\Models\SubscriptionPlan;
use App\Models\SystemAnnouncement;
use App\Models\TrainingProgram;
use App\Models\User;
use App\Services\JobRecommendationService;
use App\Services\Subscription\EmployerSubscriptionLimitService;
use App\Support\CompanyReviewData;
use App\Support\UiData;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\Request;

class PortalDataService
{
    public function __construct(
        protected EmployerSubscriptionLimitService $subscriptionLimitService,
        protected JobRecommendationService $jobRecommendationService
    ) {
    }

    /**
     * @return array<string, mixed>
     */
    public function landing(): array
    {
        $jobQuery = JobPost::query()
            ->with(['employer', 'jobCategory'])
            ->where('status', 'open')
            ->whereNotNull('approved_at')
            ->where(function ($query) {
                $query->whereNull('application_deadline')
                    ->orWhereDate('application_deadline', '>=', now()->toDateString());
            });

        return [
            'featuredJobs' => (clone $jobQuery)->where('is_featured', true)->latest()->take(3)->get()->map(fn (JobPost $jobPost) => UiData::job($jobPost))->values(),
            'latestJobs' => (clone $jobQuery)->latest()->take(3)->get()->map(fn (JobPost $jobPost) => UiData::job($jobPost))->values(),
            'jobCategories' => JobCategory::query()->orderBy('name')->pluck('name')->values(),
            'platformStats' => [
                ['label' => 'Open jobs', 'value' => JobPost::query()->where('status', 'open')->whereNotNull('approved_at')->count()],
                ['label' => 'Verified employers', 'value' => EmployerProfile::query()->where('verification_status', 'verified')->count()],
                ['label' => 'Applicants', 'value' => ApplicantProfile::query()->count()],
            ],
            'featuredEmployers' => EmployerProfile::query()
                ->with('subscriptions.subscriptionPlan')
                ->where('verification_status', 'verified')
                ->latest()
                ->take(4)
                ->get()
                ->map(fn (EmployerProfile $employer) => UiData::employer($employer))
                ->values(),
            'testimonials' => [
                ['name' => 'Maria Fernan', 'role' => 'Applicant from Maasin City', 'quote' => 'WorkDitoPH helps me find openings closer to home and keeps the application process organized.'],
                ['name' => 'Carla Mendoza', 'role' => 'HR Coordinator, Maasin Tech Solutions', 'quote' => 'The verified employer setup makes it easier to build trust with local candidates quickly.'],
                ['name' => 'Joel Rivera', 'role' => 'TESDA Training Officer', 'quote' => 'It creates a useful bridge between skills training, certifications, and real local jobs.'],
            ],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function publicJobs(Request $request, ?ApplicantProfile $applicantProfile = null): array
    {
        $savedJobIds = $applicantProfile?->savedJobs()->pluck('job_post_id')->all() ?? [];
        $appliedJobIds = $applicantProfile?->jobApplications()->pluck('job_post_id')->all() ?? [];
        $filters = [
            'keyword' => $request->string('keyword')->toString(),
            'location' => $request->string('location')->toString(),
            'category' => $request->string('category')->toString(),
            'employment_type' => $request->string('employment_type')->toString(),
            'work_setup' => $request->string('work_setup')->toString(),
            'sort' => $request->string('sort')->toString() ?: 'relevance',
        ];
        $applicantProfile?->loadMissing('certifications');
        $searchResults = $this->jobRecommendationService->searchForApplicant($applicantProfile, $filters);
        /** @var LengthAwarePaginator $jobs */
        $jobs = $searchResults['jobs'];
        $jobs->through(function (array $job) use ($savedJobIds, $appliedJobIds) {
            return [
                ...$job,
                'saved' => in_array($job['id'], $savedJobIds, true),
                'applied' => in_array($job['id'], $appliedJobIds, true),
            ];
        });

        $selectedJob = null;
        $selectedJobId = $request->integer('job');
        if ($selectedJobId) {
            $selectedJob = collect($jobs->items())->firstWhere('id', $selectedJobId);
        }

        return [
            'jobs' => $jobs,
            'categories' => JobCategory::query()->orderBy('name')->get(['id', 'name']),
            'locations' => JobPost::query()->select('municipality')->distinct()->orderBy('municipality')->pluck('municipality'),
            'filters' => $filters,
            'selectedJob' => $selectedJob,
            'savedJobIds' => $savedJobIds,
            'appliedJobIds' => $appliedJobIds,
            'searchMeta' => $searchResults['meta'],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function applicantDashboard(User $user): array
    {
        $profile = $user->applicantProfile()->with(['certifications', 'savedJobs', 'jobApplications.jobPost.employer', 'jobApplications.jobPost.jobCategory'])->firstOrFail();
        $recommendedJobs = $this->recommendedJobs($profile);
        $recentApplications = $profile->jobApplications()
            ->with(['jobPost.employer', 'applicant.certifications', 'review.applicant', 'review.employer', 'review.job'])
            ->latest('applied_at')
            ->take(4)
            ->get()
            ->map(fn (JobApplication $application) => UiData::application($application))
            ->values();
        $hiredReviewApplications = $profile->jobApplications()
            ->with(['jobPost.employer', 'review.applicant', 'review.employer', 'review.job'])
            ->where('status', 'hired')
            ->latest('reviewed_at')
            ->take(6)
            ->get()
            ->map(fn (JobApplication $application) => [
                'id' => $application->id,
                'companyName' => $application->jobPost?->employer?->company_name ?? 'Employer',
                'jobTitle' => $application->jobPost?->title ?? 'Job Post',
                'hiredAt' => $application->reviewed_at?->format('M d, Y') ?? $application->updated_at?->format('M d, Y'),
                'reviewStatus' => $application->review ? 'Reviewed' : 'Not reviewed',
                'reviewStoreUrl' => '/applicant/applications/'.$application->id.'/reviews',
                'review' => $application->review ? UiData::companyReview($application->review) : null,
            ])
            ->values();
        $statusCounts = $profile->jobApplications()
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        return [
            'applicantProfile' => $profile->only([
                'first_name',
                'middle_name',
                'last_name',
                'gender',
                'birthdate',
                'contact_number',
                'complete_address',
                'barangay',
                'municipality',
                'province',
                'education_level',
                'school_name',
                'course_or_program',
                'graduation_year',
                'work_experience_summary',
                'skills',
                'preferred_job_title',
                'preferred_location',
                'expected_salary',
                'resume_file',
                'profile_summary',
                'availability_status',
            ]),
            'profileCompletion' => $profile->profileCompletionPercentage(),
            'recommendedJobs' => $recommendedJobs,
            'recentApplications' => $recentApplications,
            'hiredReviewApplications' => $hiredReviewApplications,
            'savedJobsCount' => $profile->savedJobs()->count(),
            'applicationStats' => [
                ['label' => 'Submitted', 'value' => $statusCounts['submitted'] ?? 0],
                ['label' => 'Under Review', 'value' => $statusCounts['under_review'] ?? 0],
                ['label' => 'Shortlisted', 'value' => $statusCounts['shortlisted'] ?? 0],
                ['label' => 'Interviews', 'value' => $statusCounts['interview'] ?? 0],
            ],
            'certificationStats' => [
                'verified' => $profile->certifications()->where('verification_status', 'verified')->count(),
                'pending' => $profile->certifications()->where('verification_status', 'pending')->count(),
            ],
            'recentNotifications' => $user->notifications()->latest()->take(4)->get()->map(fn ($notification) => UiData::notification($notification))->values(),
        ];
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    public function recommendedJobs(ApplicantProfile $profile): array
    {
        $applicantSkills = collect($profile->skills ?? [])->map(fn (string $skill) => strtolower($skill))->values();

        return JobPost::query()
            ->with(['employer', 'jobCategory'])
            ->where('status', 'open')
            ->whereNotNull('approved_at')
            ->where(function ($query) {
                $query->whereNull('application_deadline')
                    ->orWhereDate('application_deadline', '>=', now()->toDateString());
            })
            ->latest()
            ->get()
            ->map(function (JobPost $jobPost) use ($profile, $applicantSkills) {
                $jobSkills = collect($jobPost->required_skills ?? [])->map(fn (string $skill) => strtolower($skill))->values();
                $skillMatches = $applicantSkills->intersect($jobSkills)->count();
                $score = min(50, $skillMatches * 12);

                if ($profile->preferred_location && strcasecmp($profile->preferred_location, $jobPost->municipality) === 0) {
                    $score += 20;
                }

                if ($profile->preferred_job_title && str_contains(strtolower($jobPost->title), strtolower($profile->preferred_job_title))) {
                    $score += 15;
                }

                if ($jobPost->created_at && $jobPost->created_at->gt(now()->subDays(10))) {
                    $score += 5;
                }

                return [
                    ...UiData::job($jobPost),
                    'score' => $score,
                ];
            })
            ->sortByDesc('score')
            ->take(3)
            ->values()
            ->all();
    }

    /**
     * @return array<string, mixed>
     */
    public function applicantApplications(User $user, Request $request): array
    {
        $status = $request->string('status')->toString();
        $profile = $user->applicantProfile()->firstOrFail();
        $query = $profile->jobApplications()->with(['jobPost.employer', 'jobPost.jobCategory', 'applicant.certifications', 'applicant.user', 'review.applicant', 'review.employer', 'review.job']);

        if ($status) {
            $query->where('status', $status);
        }

        $applications = $query->latest('applied_at')->paginate(8)->withQueryString();
        $applications->through(fn (JobApplication $application) => UiData::application($application));

        $statusCounts = $profile->jobApplications()
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        return [
            'applications' => $applications,
            'filters' => ['status' => $status],
            'statusCounts' => $statusCounts,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function applicantApplicationDetails(User $user, JobApplication $jobApplication): array
    {
        $profile = $user->applicantProfile()->firstOrFail();
        abort_unless((int) $jobApplication->applicant_id === (int) $profile->id, 403);

        $jobApplication->load(['jobPost.employer', 'jobPost.jobCategory', 'applicant.certifications', 'applicant.user', 'review.applicant', 'review.employer', 'review.job']);

        return [
            'application' => UiData::application($jobApplication),
            'job' => UiData::job($jobApplication->jobPost),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function applicantSavedJobs(User $user): array
    {
        $profile = $user->applicantProfile()->firstOrFail();
        $savedJobIds = $profile->savedJobs()->pluck('job_post_id')->all();
        $appliedJobIds = $profile->jobApplications()->pluck('job_post_id')->all();

        $savedJobs = $profile->savedJobs()
            ->with(['jobPost.employer', 'jobPost.jobCategory'])
            ->latest()
            ->paginate(8)
            ->withQueryString();

        $savedJobs->through(function ($savedJob) use ($savedJobIds, $appliedJobIds) {
            return UiData::job($savedJob->jobPost, $savedJobIds, $appliedJobIds);
        });

        return [
            'savedJobs' => $savedJobs,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function applicantJobDetails(User $user, JobPost $jobPost, Request $request): array
    {
        $profile = $user->applicantProfile()->firstOrFail();
        $jobPost->load(['employer', 'jobCategory']);

        return [
            'job' => UiData::job(
                $jobPost,
                $profile->savedJobs()->pluck('job_post_id')->all(),
                $profile->jobApplications()->pluck('job_post_id')->all(),
            ),
            ...CompanyReviewData::payload($request, $jobPost->employer, 5),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function employerDashboard(User $user): array
    {
        $profile = $user->employerProfile()->with(['subscriptions.subscriptionPlan'])->firstOrFail();
        $jobPostsQuery = $profile->jobPosts();
        $recentJobPosts = $jobPostsQuery->withCount('applications')->latest()->take(3)->get();
        $recentApplications = JobApplication::query()
            ->with(['jobPost.employer', 'applicant.certifications'])
            ->whereHas('jobPost', fn ($query) => $query->where('employer_id', $profile->id))
            ->latest('applied_at')
            ->take(2)
            ->get();
        $subscription = $profile->subscriptions()->with('subscriptionPlan')->latest('started_at')->first();
        $applications = JobApplication::query()->whereHas('jobPost', fn ($query) => $query->where('employer_id', $profile->id));

        return [
            'employerProfile' => UiData::employer($profile, $subscription?->subscriptionPlan?->name),
            'jobPostStats' => [
                'active' => $jobPostsQuery->where('status', 'open')->count(),
                'pending' => $profile->jobPosts()->where('status', 'pending_approval')->count(),
                'totalApplicants' => $applications->count(),
                'shortlisted' => (clone $applications)->where('status', 'shortlisted')->count(),
            ],
            'recentJobPosts' => $recentJobPosts->map(fn (JobPost $jobPost) => UiData::job($jobPost))->values(),
            'recentApplicants' => $recentApplications->map(fn (JobApplication $application) => UiData::application($application))->values(),
            'reviewSummary' => UiData::companyReviewSummary($profile),
            'recentReviews' => $profile->reviews()
                ->visible()
                ->with(['applicant.user', 'job'])
                ->latest()
                ->take(3)
                ->get()
                ->map(fn (CompanyReview $review) => UiData::companyReview($review))
                ->values(),
            'subscription' => $subscription ? [
                'name' => $subscription->subscriptionPlan?->name ?? 'No Plan',
                'status' => UiData::label($subscription->status),
                'endsAt' => $subscription->ends_at?->format('M d, Y'),
            ] : null,
            'recentNotifications' => $user->notifications()->latest()->take(4)->get()->map(fn ($notification) => UiData::notification($notification))->values(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function employerJobPosts(User $user, Request $request): array
    {
        $profile = $user->employerProfile()->firstOrFail();
        $filters = [
            'status' => $request->string('status')->toString(),
            'keyword' => $request->string('keyword')->toString(),
        ];

        $query = $profile->jobPosts()->with(['jobCategory'])->withCount('applications');

        if ($filters['status']) {
            $query->where('status', $filters['status']);
        }

        if ($filters['keyword']) {
            $query->where(function ($builder) use ($filters) {
                $builder->where('title', 'like', '%'.$filters['keyword'].'%')
                    ->orWhere('location', 'like', '%'.$filters['keyword'].'%')
                    ->orWhere('municipality', 'like', '%'.$filters['keyword'].'%')
                    ->orWhereHas('jobCategory', fn ($categoryQuery) => $categoryQuery->where('name', 'like', '%'.$filters['keyword'].'%'));
            });
        }

        $jobPosts = $query->latest()->paginate(10)->withQueryString();
        $jobPosts->through(fn (JobPost $jobPost) => [
            ...UiData::job($jobPost),
            'statusRaw' => $jobPost->status,
        ]);

        return [
            'jobPosts' => $jobPosts,
            'filters' => $filters,
            'statusCounts' => $profile->jobPosts()->selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status'),
            'categories' => JobCategory::query()->orderBy('name')->get(['id', 'name']),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function employerApplicants(User $user, Request $request): array
    {
        $profile = $user->employerProfile()->firstOrFail();
        $filters = [
            'status' => $request->string('status')->toString(),
            'job_post_id' => $request->string('job_post_id')->toString(),
        ];

        $query = JobApplication::query()
            ->with(['jobPost.employer', 'applicant.certifications', 'applicant.user'])
            ->whereHas('jobPost', fn ($jobPostQuery) => $jobPostQuery->where('employer_id', $profile->id));

        if ($filters['status']) {
            $query->where('status', $filters['status']);
        }

        if ($filters['job_post_id']) {
            $query->where('job_post_id', $filters['job_post_id']);
        }

        $applications = $query->latest('applied_at')->paginate(8)->withQueryString();
        $applications->through(fn (JobApplication $application) => UiData::application($application));

        return [
            'applications' => $applications,
            'jobPosts' => $profile->jobPosts()->orderBy('title')->get(['id', 'title']),
            'filters' => $filters,
            'canViewApplicantContacts' => $this->subscriptionLimitService->canViewApplicantContacts($profile),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function employerSubscription(User $user): array
    {
        $profile = $user->employerProfile()->firstOrFail();
        $current = $profile->subscriptions()->with('subscriptionPlan')->latest('started_at')->first();
        $usage = $this->subscriptionLimitService->getUsage($profile);
        $currentPlan = $this->subscriptionLimitService->getCurrentPlan($profile);
        $pendingPayment = $profile->subscriptionPayments()
            ->with(['subscriptionPlan', 'employerSubscription'])
            ->where('status', 'pending')
            ->latest()
            ->first();

        return [
            'plans' => SubscriptionPlan::query()
                ->where('is_active', true)
                ->orderByRaw('sort_order is null')
                ->orderBy('sort_order')
                ->orderBy('price_monthly')
                ->get()
                ->map(fn (SubscriptionPlan $plan) => UiData::plan($plan, $current?->subscription_plan_id === $plan->id))
                ->values(),
            'currentSubscription' => $current ? [
                'id' => $current->id,
                'name' => $current->subscriptionPlan?->name,
                'code' => $current->subscriptionPlan?->code,
                'status' => UiData::label($current->status),
                'statusRaw' => $current->status,
                'billingCycle' => UiData::label($current->billing_cycle),
                'billingCycleRaw' => $current->billing_cycle,
                'startedAt' => $current->started_at?->format('M d, Y'),
                'endsAt' => $current->ends_at?->format('M d, Y'),
                'price' => $current->billing_cycle === 'yearly'
                    ? $current->subscriptionPlan?->price_yearly
                    : $current->subscriptionPlan?->price_monthly,
            ] : ($currentPlan ? [
                'id' => null,
                'name' => $currentPlan->name,
                'code' => $currentPlan->code,
                'status' => 'Inactive',
                'statusRaw' => 'inactive',
                'billingCycle' => 'Monthly',
                'billingCycleRaw' => 'monthly',
                'startedAt' => null,
                'endsAt' => null,
                'price' => 0,
            ] : null),
            'usage' => $usage,
            'pendingPayment' => $pendingPayment ? [
                'id' => $pendingPayment->id,
                'planName' => $pendingPayment->subscriptionPlan?->name,
                'amount' => 'PHP '.number_format((float) $pendingPayment->amount, 2),
                'status' => UiData::label($pendingPayment->status),
                'statusRaw' => $pendingPayment->status,
                'billingCycle' => UiData::label($pendingPayment->billing_cycle),
                'checkoutUrl' => $pendingPayment->checkout_url,
                'createdAt' => $pendingPayment->created_at?->format('M d, Y h:i A'),
            ] : null,
            'canSimulatePayments' => app()->environment(['local', 'testing']),
            'paymongoConfigured' => filled(config('services.paymongo.secret_key')),
            'billingHistory' => $profile->subscriptionPayments()->with('subscriptionPlan')->latest()->get()->map(function ($payment) {
                return [
                    'id' => $payment->id,
                    'invoice' => 'INV-'.str_pad((string) $payment->id, 5, '0', STR_PAD_LEFT),
                    'date' => $payment->paid_at?->format('M d, Y') ?? $payment->created_at?->format('M d, Y'),
                    'amount' => 'PHP '.number_format((float) $payment->amount, 2),
                    'status' => UiData::label($payment->status),
                    'statusRaw' => $payment->status,
                    'planName' => $payment->subscriptionPlan?->name,
                    'checkoutUrl' => $payment->checkout_url,
                    'providerCheckoutId' => $payment->provider_checkout_id,
                ];
            })->values(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function adminSubscriptions(Request $request): array
    {
        $filters = [
            'search' => $request->string('search')->toString(),
            'status' => $request->string('status')->toString(),
            'payment_status' => $request->string('payment_status')->toString(),
        ];

        $subscriptions = EmployerSubscription::query()
            ->with(['employer.user', 'subscriptionPlan'])
            ->when($filters['search'], function ($query) use ($filters) {
                $query->where(function ($builder) use ($filters) {
                    $builder
                        ->whereHas('employer', fn ($employerQuery) => $employerQuery
                            ->where('company_name', 'like', '%'.$filters['search'].'%')
                            ->orWhere('company_email', 'like', '%'.$filters['search'].'%'))
                        ->orWhereHas('subscriptionPlan', fn ($planQuery) => $planQuery->where('name', 'like', '%'.$filters['search'].'%'));
                });
            })
            ->when($filters['status'], fn ($query) => $query->where('status', $filters['status']))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        $subscriptions->through(fn (EmployerSubscription $subscription) => [
            'id' => $subscription->id,
            'companyName' => $subscription->employer?->company_name,
            'companyEmail' => $subscription->employer?->company_email,
            'planName' => $subscription->subscriptionPlan?->name,
            'status' => UiData::label($subscription->status),
            'statusRaw' => $subscription->status,
            'billingCycle' => UiData::label($subscription->billing_cycle),
            'startedAt' => $subscription->started_at?->format('M d, Y'),
            'endsAt' => $subscription->ends_at?->format('M d, Y'),
            'providerCheckoutId' => $subscription->provider_checkout_id,
            'providerPaymentId' => $subscription->provider_payment_id,
        ]);

        $payments = SubscriptionPayment::query()
            ->with(['employer.user', 'subscriptionPlan', 'employerSubscription'])
            ->when($filters['search'], function ($query) use ($filters) {
                $query->where(function ($builder) use ($filters) {
                    $builder
                        ->whereHas('employer', fn ($employerQuery) => $employerQuery
                            ->where('company_name', 'like', '%'.$filters['search'].'%')
                            ->orWhere('company_email', 'like', '%'.$filters['search'].'%'))
                        ->orWhereHas('subscriptionPlan', fn ($planQuery) => $planQuery->where('name', 'like', '%'.$filters['search'].'%'));
                });
            })
            ->when($filters['payment_status'], fn ($query) => $query->where('status', $filters['payment_status']))
            ->latest()
            ->paginate(10, ['*'], 'payments_page')
            ->withQueryString();

        $payments->through(fn (SubscriptionPayment $payment) => [
            'id' => $payment->id,
            'companyName' => $payment->employer?->company_name,
            'planName' => $payment->subscriptionPlan?->name,
            'amount' => 'PHP '.number_format((float) $payment->amount, 2),
            'billingCycle' => UiData::label($payment->billing_cycle),
            'status' => UiData::label($payment->status),
            'statusRaw' => $payment->status,
            'provider' => strtoupper($payment->provider),
            'providerCheckoutId' => $payment->provider_checkout_id,
            'providerPaymentId' => $payment->provider_payment_id,
            'createdAt' => $payment->created_at?->format('M d, Y h:i A'),
            'paidAt' => $payment->paid_at?->format('M d, Y h:i A'),
            'checkoutUrl' => $payment->checkout_url,
            'subscriptionId' => $payment->employer_subscription_id,
        ]);

        return [
            'filters' => $filters,
            'subscriptions' => $subscriptions,
            'payments' => $payments,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function adminDashboard(): array
    {
        return [
            'stats' => [
                ['label' => 'Total users', 'value' => User::query()->count(), 'change' => 'All registered accounts'],
                ['label' => 'Applicants', 'value' => ApplicantProfile::query()->count(), 'change' => 'Job seekers with profiles'],
                ['label' => 'Employers', 'value' => EmployerProfile::query()->count(), 'change' => 'Active company accounts'],
                ['label' => 'Pending employers', 'value' => EmployerProfile::query()->where('verification_status', 'pending')->count(), 'change' => 'Awaiting verification'],
                ['label' => 'Job posts', 'value' => JobPost::query()->count(), 'change' => 'All listings'],
                ['label' => 'Pending jobs', 'value' => JobPost::query()->where('status', 'pending_approval')->count(), 'change' => 'Awaiting approval'],
                ['label' => 'Reviews', 'value' => CompanyReview::query()->count(), 'change' => 'Company reputation signals'],
                ['label' => 'Reports', 'value' => Report::query()->count(), 'change' => 'Moderation workload'],
            ],
            'recentUsers' => User::query()->latest()->take(5)->get()->map(fn (User $user) => UiData::user($user))->values(),
            'recentJobPosts' => JobPost::query()->with('employer')->latest()->take(5)->get()->map(fn (JobPost $jobPost) => [
                'id' => $jobPost->id,
                'title' => $jobPost->title,
                'employer' => $jobPost->employer?->company_name,
                'location' => $jobPost->municipality,
                'status' => UiData::label($jobPost->status),
            ])->values(),
            'reportSummary' => Report::query()->selectRaw('status, count(*) as total')->groupBy('status')->get()->map(fn ($row) => [
                'label' => UiData::label($row->status),
                'value' => $row->total,
            ])->values(),
            'auditLogs' => AuditLog::query()->with('user')->latest()->take(5)->get()->map(fn (AuditLog $auditLog) => [
                'id' => $auditLog->id,
                'title' => UiData::label($auditLog->action),
                'description' => ($auditLog->user?->name ?? 'System').' updated '.$auditLog->table_name,
            ])->values(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function adminUsers(Request $request): array
    {
        $filters = [
            'search' => $request->string('search')->toString(),
            'role' => $request->string('role')->toString(),
            'status' => $request->string('status')->toString(),
        ];

        $query = User::query();

        if ($filters['search']) {
            $query->where(function ($builder) use ($filters) {
                $builder->where('name', 'like', '%'.$filters['search'].'%')
                    ->orWhere('email', 'like', '%'.$filters['search'].'%')
                    ->orWhere('role', 'like', '%'.$filters['search'].'%')
                    ->orWhere('status', 'like', '%'.$filters['search'].'%');
            });
        }

        if ($filters['role']) {
            $query->where('role', $filters['role']);
        }

        if ($filters['status']) {
            $query->where('status', $filters['status']);
        }

        $users = $query->latest()->paginate(12)->withQueryString();
        $users->through(fn (User $user) => UiData::user($user));

        return [
            'users' => $users,
            'filters' => $filters,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function adminEmployerVerifications(Request $request): array
    {
        $status = $request->string('status')->toString() ?: 'pending';
        $query = EmployerProfile::query()->with('subscriptions.subscriptionPlan');

        if ($status) {
            $query->where('verification_status', $status);
        }

        $employers = $query->latest()->paginate(8)->withQueryString();
        $employers->through(fn (EmployerProfile $employer) => UiData::employer($employer));

        return [
            'employers' => $employers,
            'filters' => ['status' => $status],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function adminJobApprovals(Request $request): array
    {
        $status = $request->string('status')->toString() ?: 'pending_approval';
        $query = JobPost::query()->with(['employer', 'jobCategory']);

        if ($status) {
            $query->where('status', $status);
        }

        $jobPosts = $query->latest()->paginate(10)->withQueryString();
        $jobPosts->through(fn (JobPost $jobPost) => [
            ...UiData::job($jobPost),
            'employer' => $jobPost->employer?->company_name,
            'category' => $jobPost->jobCategory?->name,
            'location' => $jobPost->municipality,
            'statusRaw' => $jobPost->status,
        ]);

        return [
            'jobPosts' => $jobPosts,
            'filters' => ['status' => $status],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function notifications(User $user): array
    {
        $notifications = $user->notifications()->latest()->paginate(12);
        $notifications->through(fn ($notification) => UiData::notification($notification));

        return ['notifications' => $notifications];
    }

    /**
     * @return array<string, mixed>
     */
    public function trainingProviderDashboard(User $user): array
    {
        $profile = $user->trainingProviderProfile()->firstOrFail();

        return [
            'providerProfile' => [
                'providerName' => $profile->provider_name,
                'providerType' => UiData::label($profile->provider_type),
                'verificationStatus' => UiData::label($profile->verification_status),
                'municipality' => $profile->municipality,
            ],
            'trainingPrograms' => TrainingProgram::query()
                ->where('training_provider_id', $profile->id)
                ->latest()
                ->take(5)
                ->get()
                ->map(fn (TrainingProgram $program) => UiData::trainingProgram($program))
                ->values(),
            'certificationRequests' => $profile->certifications()->latest()->take(5)->get()->map(fn ($certification) => UiData::certification($certification))->values(),
            'recentNotifications' => $user->notifications()->latest()->take(4)->get()->map(fn ($notification) => UiData::notification($notification))->values(),
        ];
    }
}
