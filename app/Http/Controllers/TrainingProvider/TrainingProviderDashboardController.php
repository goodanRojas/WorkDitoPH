<?php

namespace App\Http\Controllers\TrainingProvider;

use App\Http\Controllers\Controller;
use App\Services\Portal\PortalDataService;
use Inertia\Inertia;
use Inertia\Response;

class TrainingProviderDashboardController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('TrainingProvider/Dashboard', $this->portalDataService->trainingProviderDashboard(request()->user()));
    }
}
