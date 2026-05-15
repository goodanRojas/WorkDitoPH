<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\Portal\PortalDataService;
use Inertia\Inertia;
use Inertia\Response;

class AdminNotificationController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Admin/Notifications', $this->portalDataService->notifications(request()->user()));
    }
}
