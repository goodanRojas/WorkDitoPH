<?php

namespace App\Policies;

use App\Models\CompanyReview;
use App\Models\JobApplication;
use App\Models\User;

class CompanyReviewPolicy
{
    public function create(User $user, JobApplication $application): bool
    {
        $profile = $user->applicantProfile;

        if (! $user->isApplicant() || ! $profile) {
            return false;
        }

        if ((int) $application->applicant_id !== (int) $profile->id) {
            return false;
        }

        if ($application->status !== 'hired') {
            return false;
        }

        return ! CompanyReview::query()
            ->where('application_id', $application->id)
            ->orWhere(function ($query) use ($application, $profile) {
                $query->where('applicant_id', $profile->id)
                    ->where('job_id', $application->job_post_id);
            })
            ->exists();
    }

    public function update(User $user, CompanyReview $companyReview): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        return $user->isApplicant()
            && $user->applicantProfile
            && (int) $companyReview->applicant_id === (int) $user->applicantProfile->id;
    }

    public function delete(User $user, CompanyReview $companyReview): bool
    {
        return $user->isAdmin();
    }
}
