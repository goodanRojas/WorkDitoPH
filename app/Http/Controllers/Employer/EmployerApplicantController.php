<?php

namespace App\Http\Controllers\Employer;

use App\Events\JobApplicationStatusUpdated;
use App\Http\Controllers\Controller;
use App\Http\Requests\Employer\UpdateEmployerApplicationStatusRequest;
use App\Models\JobApplication;
use App\Services\Portal\PortalDataService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class EmployerApplicantController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Employer/Applicants', $this->portalDataService->employerApplicants(request()->user(), request()));
    }

    public function updateStatus(UpdateEmployerApplicationStatusRequest $request, JobApplication $jobApplication): RedirectResponse
    {
        $employerProfile = $request->user()->employerProfile()->firstOrFail();

        abort_unless((int) $jobApplication->jobPost()->value('employer_id') === (int) $employerProfile->id, 403);

        $oldStatus = $jobApplication->status;
        $jobApplication->forceFill([
            'status' => $request->validated('status'),
            'reviewed_at' => now(),
        ])->save();

        event(new JobApplicationStatusUpdated($jobApplication->load(['jobPost.employer.user', 'applicant.user']), $oldStatus));

        return back()->with('success', 'Application status updated successfully.');
    }
}
