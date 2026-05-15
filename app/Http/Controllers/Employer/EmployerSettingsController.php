<?php

namespace App\Http\Controllers\Employer;

use App\Http\Controllers\Controller;
use App\Http\Requests\Employer\UpdateEmployerSettingsAccountRequest;
use App\Http\Requests\Employer\UpdateEmployerSettingsCompanyRequest;
use App\Http\Requests\Employer\UpdateEmployerSettingsPasswordRequest;
use App\Support\EmployerProfileFiles;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class EmployerSettingsController extends Controller
{
    public function edit(): Response
    {
        $user = request()->user()->loadMissing('employerProfile');

        return Inertia::render('Employer/Settings', [
            'user' => [
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'address' => $user->address,
            ],
            'profile' => $user->employerProfile,
            'companyFiles' => EmployerProfileFiles::data($user->employerProfile),
        ]);
    }

    public function updateCompany(UpdateEmployerSettingsCompanyRequest $request): RedirectResponse
    {
        $profile = $request->user()->employerProfile()->firstOrNew();
        $data = $request->validated();
        $oldFilesToDelete = [];

        foreach (['company_logo' => 'company-logos', 'business_permit_file' => 'business-permits'] as $field => $directory) {
            if (! $request->hasFile($field)) {
                unset($data[$field]);
                continue;
            }

            if ($profile->{$field}) {
                $oldFilesToDelete[] = $profile->{$field};
            }

            $data[$field] = $request->file($field)->store($directory, 'public');
        }

        $profile->fill([
            ...$data,
            'user_id' => $request->user()->id,
        ])->save();

        foreach ($oldFilesToDelete as $oldFile) {
            if ($oldFile && Storage::disk('public')->exists($oldFile)) {
                Storage::disk('public')->delete($oldFile);
            }
        }

        return back()->with('success', 'Employer company settings updated successfully.');
    }

    public function updateAccount(UpdateEmployerSettingsAccountRequest $request): RedirectResponse
    {
        $user = $request->user();
        $data = $request->validated();

        if (($data['email'] ?? null) !== $user->email) {
            $data['email_verified_at'] = null;
        }

        $user->fill($data)->save();

        return back()->with('success', 'Employer account settings updated successfully.');
    }

    public function updatePassword(UpdateEmployerSettingsPasswordRequest $request): RedirectResponse
    {
        $request->user()->forceFill([
            'password' => Hash::make($request->validated('password')),
        ])->save();

        return back()->with('success', 'Employer password updated successfully.');
    }
}
