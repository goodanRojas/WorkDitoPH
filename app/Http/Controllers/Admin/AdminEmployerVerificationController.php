<?php

namespace App\Http\Controllers\Admin;

use App\Events\EmployerVerificationStatusUpdated;
use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\EmployerProfile;
use Illuminate\Http\RedirectResponse;
use App\Services\Portal\PortalDataService;
use Inertia\Inertia;
use Inertia\Response;

class AdminEmployerVerificationController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Admin/EmployerVerifications', $this->portalDataService->adminEmployerVerifications(request()));
    }

    public function approve(EmployerProfile $employerProfile): RedirectResponse
    {
        $admin = request()->user();
        $oldValues = $employerProfile->only(['verification_status', 'verified_at']);
        $oldStatus = $employerProfile->verification_status;

        $employerProfile->forceFill([
            'verification_status' => 'verified',
            'verified_at' => now(),
        ])->save();

        AuditLog::query()->create([
            'user_id' => $admin->id,
            'action' => 'employer_verified',
            'table_name' => 'employer_profiles',
            'record_id' => $employerProfile->id,
            'old_values' => $oldValues,
            'new_values' => $employerProfile->only(['verification_status', 'verified_at']),
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);

        event(new EmployerVerificationStatusUpdated($employerProfile->load('user'), $oldStatus));

        return back()->with('success', 'Employer approved successfully.');
    }

    public function reject(EmployerProfile $employerProfile): RedirectResponse
    {
        $admin = request()->user();
        $oldValues = $employerProfile->only(['verification_status', 'verified_at']);
        $oldStatus = $employerProfile->verification_status;

        $employerProfile->forceFill([
            'verification_status' => 'rejected',
            'verified_at' => null,
        ])->save();

        AuditLog::query()->create([
            'user_id' => $admin->id,
            'action' => 'employer_rejected',
            'table_name' => 'employer_profiles',
            'record_id' => $employerProfile->id,
            'old_values' => $oldValues,
            'new_values' => $employerProfile->only(['verification_status', 'verified_at']),
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);

        event(new EmployerVerificationStatusUpdated($employerProfile->load('user'), $oldStatus));

        return back()->with('success', 'Employer rejected successfully.');
    }
}
