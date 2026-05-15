<?php

namespace App\Http\Controllers\Employer;

use App\Http\Controllers\Controller;
use App\Http\Requests\Employer\StoreEmployerJobPostRequest;
use App\Http\Requests\Employer\UpdateEmployerJobPostRequest;
use App\Models\JobPost;
use App\Models\User;
use App\Notifications\NewJobPostForReviewNotification;
use App\Services\Portal\PortalDataService;
use App\Services\Subscription\EmployerSubscriptionLimitService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EmployerJobPostController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService,
        protected EmployerSubscriptionLimitService $subscriptionLimitService
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Employer/JobPosts', $this->portalDataService->employerJobPosts(request()->user(), request()));
    }

    public function create(): Response
    {
        $employerProfile = request()->user()->employerProfile()->firstOrFail();

        return Inertia::render('Employer/CreateJobPost', [
            'categories' => \App\Models\JobCategory::query()->orderBy('name')->get(['id', 'name']),
            'subscriptionUsage' => $this->subscriptionLimitService->getUsage($employerProfile),
            'canCreateJobPost' => $this->subscriptionLimitService->canCreateJobPost($employerProfile),
        ]);
    }

    public function store(StoreEmployerJobPostRequest $request): RedirectResponse
    {
        $employerProfile = $request->user()->employerProfile()->firstOrFail();
        $data = $request->validated();

        if ($data['status'] === 'pending_approval' && ! $this->subscriptionLimitService->canCreateJobPost($employerProfile)) {
            return back()
                ->withErrors(['status' => 'You have reached your job post limit. Please upgrade your plan.'])
                ->withInput();
        }

        $jobPost = $employerProfile->jobPosts()->create($data);

        if ($jobPost->status === 'pending_approval') {
            $jobPost->loadMissing('employer');

            User::query()
                ->where('role', User::ROLE_ADMIN)
                ->where('status', 'active')
                ->get()
                ->each(fn (User $admin) => $admin->notify(new NewJobPostForReviewNotification($jobPost)));
        }

        return redirect()
            ->route('employer.job-posts.index')
            ->with(
                'success',
                $jobPost->status === 'draft'
                    ? 'Job post saved as draft.'
                    : 'Job post submitted for admin approval.'
            );
    }

    public function show(JobPost $jobPost): Response
    {
        $jobPost = $this->ownedJobPost(request(), $jobPost)->load(['jobCategory', 'employer', 'applications.applicant.user']);
        $jobPost->loadCount('applications');

        return Inertia::render('Employer/JobPostDetails', [
            'jobPost' => [
                'id' => $jobPost->id,
                'title' => $jobPost->title,
                'category' => $jobPost->jobCategory?->name,
                'company' => $jobPost->employer?->company_name,
                'location' => $jobPost->location,
                'barangay' => $jobPost->barangay,
                'municipality' => $jobPost->municipality,
                'province' => $jobPost->province,
                'employmentType' => \App\Support\UiData::label($jobPost->employment_type),
                'workSetup' => \App\Support\UiData::label($jobPost->work_setup),
                'salaryMin' => $jobPost->salary_min,
                'salaryMax' => $jobPost->salary_max,
                'salaryType' => $jobPost->salary_type ? \App\Support\UiData::label($jobPost->salary_type) : null,
                'description' => $jobPost->description,
                'qualifications' => $jobPost->qualifications,
                'responsibilities' => $jobPost->responsibilities,
                'skills' => $jobPost->required_skills ?? [],
                'vacancies' => $jobPost->number_of_vacancies,
                'applicationDeadline' => $jobPost->application_deadline?->toDateString(),
                'status' => \App\Support\UiData::label($jobPost->status),
                'statusRaw' => $jobPost->status,
                'applicantsCount' => $jobPost->applications_count,
                'createdAt' => $jobPost->created_at?->format('M d, Y h:i A'),
                'updatedAt' => $jobPost->updated_at?->format('M d, Y h:i A'),
            ],
        ]);
    }

    public function edit(JobPost $jobPost): Response
    {
        $jobPost = $this->ownedJobPost(request(), $jobPost);

        return Inertia::render('Employer/EditJobPost', [
            'jobPost' => [
                ...$jobPost->only([
                    'id',
                    'title',
                    'job_category_id',
                    'employment_type',
                    'work_setup',
                    'salary_min',
                    'salary_max',
                    'salary_type',
                    'location',
                    'barangay',
                    'municipality',
                    'province',
                    'description',
                    'qualifications',
                    'responsibilities',
                    'required_skills',
                    'number_of_vacancies',
                    'status',
                ]),
                'application_deadline' => $jobPost->application_deadline?->toDateString(),
            ],
            'categories' => \App\Models\JobCategory::query()->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(UpdateEmployerJobPostRequest $request, JobPost $jobPost): RedirectResponse
    {
        $jobPost = $this->ownedJobPost($request, $jobPost);
        $oldStatus = $jobPost->status;
        $data = $request->validated();

        $majorFields = collect([
            'title',
            'job_category_id',
            'employment_type',
            'work_setup',
            'salary_min',
            'salary_max',
            'salary_type',
            'location',
            'barangay',
            'municipality',
            'province',
            'description',
            'qualifications',
            'responsibilities',
            'required_skills',
            'number_of_vacancies',
            'application_deadline',
        ]);

        $hasMajorChanges = $majorFields->contains(function ($field) use ($jobPost, $data) {
            $current = $jobPost->{$field};
            $next = $data[$field] ?? null;

            if (is_array($current) || is_array($next)) {
                return $current !== $next;
            }

            return (string) ($current ?? '') !== (string) ($next ?? '');
        });

        if ($hasMajorChanges && in_array($jobPost->status, ['open', 'paused', 'closed'], true)) {
            $data['status'] = 'pending_approval';
            $data['approved_at'] = null;
            $data['approved_by'] = null;
        } else {
            $data['status'] = $jobPost->status;
        }

        $jobPost->fill($data)->save();

        if ($data['status'] === 'pending_approval' && $oldStatus !== 'pending_approval') {
            $this->notifyAdminsForReview($jobPost->fresh('employer'));
        }

        return redirect()
            ->route('employer.job-posts.show', $jobPost)
            ->with('success', $data['status'] === 'pending_approval'
                ? 'Job post updated and resubmitted for admin approval.'
                : 'Job post updated successfully.');
    }

    public function applicants(Request $request, JobPost $jobPost): Response
    {
        $jobPost = $this->ownedJobPost($request, $jobPost);
        $mutableRequest = Request::create(
            $request->path(),
            'GET',
            array_merge($request->query(), [
            'job_post_id' => $jobPost->id,
            'status' => $request->string('status')->toString(),
        ]));

        return Inertia::render('Employer/Applicants', [
            ...$this->portalDataService->employerApplicants($request->user(), $mutableRequest),
            'jobPost' => [
                'id' => $jobPost->id,
                'title' => $jobPost->title,
                'status' => \App\Support\UiData::label($jobPost->status),
            ],
        ]);
    }

    public function submitForApproval(Request $request, JobPost $jobPost): RedirectResponse
    {
        $jobPost = $this->ownedJobPost($request, $jobPost);
        abort_unless(in_array($jobPost->status, ['draft', 'rejected'], true), 422);

        if (! $this->subscriptionLimitService->canCreateJobPost($jobPost->employer()->firstOrFail())) {
            return back()->with('error', 'You have reached your job post limit. Please upgrade your plan.');
        }

        $jobPost->forceFill([
            'status' => 'pending_approval',
            'approved_at' => null,
            'approved_by' => null,
        ])->save();

        $this->notifyAdminsForReview($jobPost->fresh('employer'));

        return back()->with('success', 'Job post submitted for admin approval.');
    }

    public function pause(Request $request, JobPost $jobPost): RedirectResponse
    {
        $jobPost = $this->ownedJobPost($request, $jobPost);
        abort_unless($jobPost->status === 'open', 422);

        $jobPost->forceFill(['status' => 'paused'])->save();

        return back()->with('success', 'Job post paused successfully.');
    }

    public function close(Request $request, JobPost $jobPost): RedirectResponse
    {
        $jobPost = $this->ownedJobPost($request, $jobPost);
        abort_unless(in_array($jobPost->status, ['open', 'paused'], true), 422);

        $jobPost->forceFill(['status' => 'closed'])->save();

        return back()->with('success', 'Job post closed successfully.');
    }

    public function reopen(Request $request, JobPost $jobPost): RedirectResponse
    {
        $jobPost = $this->ownedJobPost($request, $jobPost);
        abort_unless($jobPost->status === 'paused' && $jobPost->approved_at !== null, 422);

        if (! $this->subscriptionLimitService->canCreateJobPost($jobPost->employer()->firstOrFail())) {
            return back()->with('error', 'You have reached your job post limit. Please upgrade your plan.');
        }

        $jobPost->forceFill(['status' => 'open'])->save();

        return back()->with('success', 'Job post reopened successfully.');
    }

    protected function ownedJobPost(Request $request, JobPost $jobPost): JobPost
    {
        $employerProfile = $request->user()->employerProfile()->firstOrFail();
        abort_unless((int) $jobPost->employer_id === (int) $employerProfile->id, 403);

        return $jobPost;
    }

    protected function notifyAdminsForReview(JobPost $jobPost): void
    {
        User::query()
            ->where('role', User::ROLE_ADMIN)
            ->where('status', 'active')
            ->get()
            ->each(fn (User $admin) => $admin->notify(new NewJobPostForReviewNotification($jobPost)));
    }
}
