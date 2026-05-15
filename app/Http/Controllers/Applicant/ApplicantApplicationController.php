<?php

namespace App\Http\Controllers\Applicant;

use App\Events\JobApplicationStatusUpdated;
use App\Http\Controllers\Controller;
use App\Models\JobApplication;
use App\Services\Portal\PortalDataService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ApplicantApplicationController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Applicant/Applications', $this->portalDataService->applicantApplications(request()->user(), request()));
    }

    public function show(JobApplication $jobApplication): Response
    {
        return Inertia::render('Applicant/ApplicationShow', $this->portalDataService->applicantApplicationDetails(request()->user(), $jobApplication));
    }

    public function withdraw(JobApplication $jobApplication): RedirectResponse
    {
        $profile = request()->user()->applicantProfile()->firstOrFail();

        abort_unless((int) $jobApplication->applicant_id === (int) $profile->id, 403);

        if (in_array($jobApplication->status, ['hired', 'rejected', 'withdrawn'], true)) {
            return back()->with('error', 'You cannot withdraw this application.');
        }

        $oldStatus = $jobApplication->status;

        $jobApplication->forceFill([
            'status' => 'withdrawn',
            'reviewed_at' => now(),
        ])->save();

        event(new JobApplicationStatusUpdated(
            $jobApplication->load(['jobPost.employer.user', 'applicant.user']),
            $oldStatus,
            request()->user(),
            'withdrawn'
        ));

        return redirect()
            ->route('applicant.applications.index', array_filter([
                'status' => request('status'),
                'page' => request('page'),
            ]))
            ->with('success', 'Application withdrawn successfully.');
    }
}
