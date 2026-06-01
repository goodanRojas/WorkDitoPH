<?php

namespace App\Http\Controllers\Applicant;

use App\Http\Controllers\Controller;
use App\Http\Requests\Applicant\UpdateApplicantProfileRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;

class ApplicantProfileController extends Controller
{
    public function edit(): Response
    {
        Log::info(request()->user()->applicantProfile);
        return Inertia::render('Applicant/Profile', [
            'profile' => request()->user()->applicantProfile,
        ]);
    }

    public function update(UpdateApplicantProfileRequest $request): RedirectResponse
    {
        $profile = $request->user()->applicantProfile()->firstOrNew();
        $data = $request->validated();
        Log::info($data);
        if ($request->hasFile('resume_file')) {
            if ($profile->resume_file) {
                Storage::disk('public')->delete($profile->resume_file);
            }

            $data['resume_file'] = $request->file('resume_file')->store('resumes', 'public');
        } else {
            unset($data['resume_file']);
        }

        $data['user_id'] = $request->user()->id;
        $profile->fill($data)->save();

        return back()->with('success', 'Applicant profile updated successfully.');
    }
}
