<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateAdminUserStatusRequest;
use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use App\Services\Portal\PortalDataService;
use Inertia\Inertia;
use Inertia\Response;

class AdminUserController extends Controller
{
    public function __construct(
        protected PortalDataService $portalDataService
    ) {
    }

    public function index(): Response
    {
        return Inertia::render('Admin/Users', $this->portalDataService->adminUsers(request()));
    }

    public function updateStatus(UpdateAdminUserStatusRequest $request, User $user): RedirectResponse
    {
        $admin = $request->user();

        if ($admin->is($user)) {
            return back()->with('error', 'You cannot change your own account status.');
        }

        $oldValues = $user->only(['status']);
        $user->forceFill([
            'status' => $request->validated('status'),
        ])->save();

        AuditLog::query()->create([
            'user_id' => $admin->id,
            'action' => 'user_status_updated',
            'table_name' => 'users',
            'record_id' => $user->id,
            'old_values' => $oldValues,
            'new_values' => $user->only(['status']),
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        return back()->with('success', 'User updated successfully.');
    }
}
