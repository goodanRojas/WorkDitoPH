<?php

namespace App\Http\Controllers\Applicant;

use App\Http\Controllers\Controller;
use App\Http\Requests\Applicant\UpdateApplicantSettingsAccountRequest;
use App\Http\Requests\Applicant\UpdateApplicantSettingsPasswordRequest;
use App\Http\Requests\Applicant\UpdateApplicantSettingsProfileRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ApplicantSettingsController extends Controller
{
    public function edit(): Response
    {
        $user = request()->user()->loadMissing('applicantProfile');

        return Inertia::render('Applicant/Settings', [
            'user' => [
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'address' => $user->address,
            ],
            'profile' => $user->applicantProfile,
        ]);
    }

    public function updateProfile(UpdateApplicantSettingsProfileRequest $request): RedirectResponse
    {
        $user = $request->user();
        $profile = $user->applicantProfile()->firstOrNew();
        $data = $request->validated();

        if ($request->hasFile('resume_file')) {
            if ($profile->resume_file) {
                Storage::disk('public')->delete($profile->resume_file);
            }

            $data['resume_file'] = $request->file('resume_file')->store('resumes', 'public');
        } else {
            unset($data['resume_file']);
        }

        DB::transaction(function () use ($user, $profile, $data) {
            $profile->fill([
                ...$data,
                'user_id' => $user->id,
            ]);
            $profile->save();

            $user->forceFill([
                'name' => trim(collect([$profile->first_name, $profile->middle_name, $profile->last_name])->filter()->implode(' ')),
            ])->save();
        });

        return back()->with('success', 'Applicant profile settings updated successfully.');
    }

    public function updateAccount(UpdateApplicantSettingsAccountRequest $request): RedirectResponse
    {
        $user = $request->user();
        $data = $request->validated();

        if (($data['email'] ?? null) !== $user->email) {
            $data['email_verified_at'] = null;
        }

        $user->fill($data)->save();

        return back()->with('success', 'Account settings updated successfully.');
    }

    public function updatePassword(UpdateApplicantSettingsPasswordRequest $request): RedirectResponse
    {
        $request->user()->forceFill([
            'password' => Hash::make($request->validated('password')),
        ])->save();

        return back()->with('success', 'Password updated successfully.');
    }
}
