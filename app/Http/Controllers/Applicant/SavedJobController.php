<?php

namespace App\Http\Controllers\Applicant;

use App\Http\Controllers\Controller;
use App\Services\Portal\PortalDataService;
use Inertia\Inertia;
use Inertia\Response;

class SavedJobController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Applicant/SavedJobs', $this->portalDataService->applicantSavedJobs(request()->user()));
    }
}
