<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\JobPost;
use App\Services\Portal\PortalDataService;
use App\Support\CompanyReviewData;
use App\Support\UiData;
use Inertia\Inertia;
use Inertia\Response;

class PublicJobController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Public/Jobs', $this->portalDataService->publicJobs(request(), request()->user()?->applicantProfile));
    }

    public function show(JobPost $jobPost): Response
    {
        $jobPost->load(['employer', 'jobCategory']);

        return Inertia::render('Public/JobDetails', [
            'selectedJob' => UiData::job($jobPost),
            ...CompanyReviewData::payload(request(), $jobPost->employer, 5),
        ]);
    }
}
