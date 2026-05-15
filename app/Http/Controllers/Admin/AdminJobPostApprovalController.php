<?php

namespace App\Http\Controllers\Admin;

use App\Events\JobPostStatusUpdated;
use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\JobPost;
use Illuminate\Http\RedirectResponse;
use App\Services\Portal\PortalDataService;
use Inertia\Inertia;
use Inertia\Response;

class AdminJobPostApprovalController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Admin/JobPostApprovals', $this->portalDataService->adminJobApprovals(request()));
    }

    public function approve(JobPost $jobPost): RedirectResponse
    {
        $admin = request()->user();
        $oldValues = $jobPost->only(['status', 'approved_by', 'approved_at']);
        $oldStatus = $jobPost->status;

        $jobPost->forceFill([
            'status' => 'open',
            'approved_by' => $admin->id,
            'approved_at' => now(),
        ])->save();

        AuditLog::query()->create([
            'user_id' => $admin->id,
            'action' => 'job_post_approved',
            'table_name' => 'job_posts',
            'record_id' => $jobPost->id,
            'old_values' => $oldValues,
            'new_values' => $jobPost->only(['status', 'approved_by', 'approved_at']),
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);

        event(new JobPostStatusUpdated($jobPost->load('employer.user'), $oldStatus));

        return back()->with('success', 'Job post approved successfully.');
    }

    public function reject(JobPost $jobPost): RedirectResponse
    {
        $admin = request()->user();
        $oldValues = $jobPost->only(['status', 'approved_by', 'approved_at']);
        $oldStatus = $jobPost->status;

        $jobPost->forceFill([
            'status' => 'rejected',
            'approved_by' => $admin->id,
            'approved_at' => null,
        ])->save();

        AuditLog::query()->create([
            'user_id' => $admin->id,
            'action' => 'job_post_rejected',
            'table_name' => 'job_posts',
            'record_id' => $jobPost->id,
            'old_values' => $oldValues,
            'new_values' => $jobPost->only(['status', 'approved_by', 'approved_at']),
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);

        event(new JobPostStatusUpdated($jobPost->load('employer.user'), $oldStatus));

        return back()->with('success', 'Job post rejected successfully.');
    }
}
