<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateAdminSettingsAccountRequest;
use App\Http\Requests\Admin\UpdateAdminSettingsPasswordRequest;
use App\Http\Requests\Admin\UpdateAdminSettingsProfileRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;

class AdminSettingsController extends Controller
{
    public function edit(): Response
    {
        $user = request()->user()->loadMissing('adminProfile');

        return Inertia::render('Admin/Settings', [
            'user' => [
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'address' => $user->address,
            ],
            'profile' => $user->adminProfile,
        ]);
    }

    public function updateProfile(UpdateAdminSettingsProfileRequest $request): RedirectResponse
    {
        $user = $request->user();
        $profile = $user->adminProfile()->firstOrNew();
        $data = $request->validated();

        DB::transaction(function () use ($user, $profile, $data) {
            $profile->fill([
                ...$data,
                'user_id' => $user->id,
            ])->save();

            $user->forceFill([
                'name' => trim($data['first_name'].' '.$data['last_name']),
            ])->save();
        });

        return back()->with('success', 'Admin profile settings updated successfully.');
    }

    public function updateAccount(UpdateAdminSettingsAccountRequest $request): RedirectResponse
    {
        $user = $request->user();
        $data = $request->validated();

        if (($data['email'] ?? null) !== $user->email) {
            $data['email_verified_at'] = null;
        }

        $user->fill($data)->save();

        return back()->with('success', 'Admin account settings updated successfully.');
    }

    public function updatePassword(UpdateAdminSettingsPasswordRequest $request): RedirectResponse
    {
        $request->user()->forceFill([
            'password' => Hash::make($request->validated('password')),
        ])->save();

        return back()->with('success', 'Admin password updated successfully.');
    }
}
