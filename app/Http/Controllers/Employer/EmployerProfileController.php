<?php

namespace App\Http\Controllers\Employer;

use App\Events\EmployerProfileSubmitted;
use App\Http\Controllers\Controller;
use App\Models\CompanyReview;
use App\Http\Requests\Employer\UpdateEmployerProfileRequest;
use App\Support\EmployerProfileFiles;
use App\Support\UiData;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response as HttpResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class EmployerProfileController extends Controller
{
    public function edit(): Response
    {
        $profile = request()->user()->employerProfile;
        $reviews = $profile?->reviews()
            ->visible()
            ->with(['applicant.user', 'job'])
            ->latest()
            ->paginate(5, ['*'], 'reviews_page')
            ->withQueryString();

        $reviews?->through(fn (CompanyReview $review) => UiData::companyReview($review));

        return Inertia::render('Employer/Profile', [
            'profile' => $profile,
            'companyFiles' => EmployerProfileFiles::data($profile),
            'reviewSummary' => $profile ? UiData::companyReviewSummary($profile) : null,
            'reviews' => $reviews,
        ]);
    }

    public function update(UpdateEmployerProfileRequest $request): RedirectResponse
    {
        $profile = $request->user()->employerProfile()->firstOrNew();
        $wasNew = ! $profile->exists;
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

        $data['user_id'] = $request->user()->id;

        if (! $profile->exists) {
            $data['verification_status'] = 'pending';
        }

        $profile->fill($data)->save();

        foreach ($oldFilesToDelete as $oldFile) {
            if ($oldFile && Storage::disk('public')->exists($oldFile)) {
                Storage::disk('public')->delete($oldFile);
            }
        }

        if ($wasNew) {
            event(new EmployerProfileSubmitted($profile->load('user')));
        }

        return back()->with('success', 'Employer profile updated successfully.');
    }

    public function previewFile(Request $request, string $field): HttpResponse
    {
        $profile = $request->user()->employerProfile()->firstOrFail();
        abort_unless(in_array($field, EmployerProfileFiles::allowedFields(), true), 404);
        abort_unless($profile->{$field}, 404);

        $path = Storage::disk('public')->path($profile->{$field});
        abort_unless(is_file($path), 404);

        return response()->file($path, [
            'Content-Type' => Storage::disk('public')->mimeType($profile->{$field}) ?: 'application/octet-stream',
        ]);
    }

    public function downloadFile(Request $request, string $field): HttpResponse
    {
        $profile = $request->user()->employerProfile()->firstOrFail();
        abort_unless(in_array($field, EmployerProfileFiles::allowedFields(), true), 404);
        abort_unless($profile->{$field}, 404);
        abort_unless(Storage::disk('public')->exists($profile->{$field}), 404);

        return Storage::disk('public')->download($profile->{$field}, basename($profile->{$field}));
    }
}
