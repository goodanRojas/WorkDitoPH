<?php

namespace App\Http\Controllers\Applicant;

use App\Events\JobApplicationSubmitted;
use App\Events\JobSearchPerformed;
use App\Http\Controllers\Controller;
use App\Models\JobApplication;
use App\Models\JobPost;
use App\Models\SavedJob;
use App\Services\Portal\PortalDataService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ApplicantJobController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService
    ) {
    }

    public function index(): Response
    {
        $data = $this->portalDataService->publicJobs(request(), request()->user()->applicantProfile);

        event(new JobSearchPerformed(
            request()->user(),
            $data['filters'],
            $data['jobs']->total(),
            collect($data['jobs']->items())->pluck('id')->take(5)->values()->all(),
        ));

        return Inertia::render('Applicant/JobSearch', $data);
    }

    public function show(JobPost $jobPost): Response
    {
        abort_unless($jobPost->status === 'open' && $jobPost->approved_at !== null, 404);

        return Inertia::render('Applicant/JobDetails', $this->portalDataService->applicantJobDetails(request()->user(), $jobPost, request()));
    }

    public function save(JobPost $jobPost): RedirectResponse
    {
        abort_unless($jobPost->status === 'open' && $jobPost->approved_at !== null, 404);

        $profile = request()->user()->applicantProfile()->firstOrFail();

        SavedJob::firstOrCreate([
            'applicant_id' => $profile->id,
            'job_post_id' => $jobPost->id,
        ]);

        return back()->with('success', 'Job saved successfully.');
    }

    public function unsave(JobPost $jobPost): RedirectResponse
    {
        $profile = request()->user()->applicantProfile()->firstOrFail();

        SavedJob::query()
            ->where('applicant_id', $profile->id)
            ->where('job_post_id', $jobPost->id)
            ->delete();

        return back()->with('success', 'Job removed from saved jobs.');
    }

    public function apply(JobPost $jobPost): RedirectResponse
    {
        abort_unless($jobPost->status === 'open' && $jobPost->approved_at !== null, 404);

        $profile = request()->user()->applicantProfile()->firstOrFail();

        $alreadyApplied = JobApplication::query()
            ->where('applicant_id', $profile->id)
            ->where('job_post_id', $jobPost->id)
            ->exists();

        if ($alreadyApplied) {
            return back()->with('error', 'You already applied for this job.');
        }

        $application = JobApplication::create([
            'job_post_id' => $jobPost->id,
            'applicant_id' => $profile->id,
            'resume_file' => $profile->resume_file,
            'status' => 'submitted',
            'applied_at' => now(),
        ]);

        event(new JobApplicationSubmitted($application->load(['jobPost.employer.user', 'applicant.user'])));

        return back()->with('success', 'Application submitted successfully.');
    }
}
