<?php

namespace Database\Seeders;

use App\Models\ApplicantProfile;
use App\Models\JobPost;
use App\Models\SavedJob;
use Illuminate\Database\Seeder;

class SavedJobSeeder extends Seeder
{
    /**
     * Seed saved jobs while respecting unique applicant/job pairs.
     */
    public function run(): void
    {
        $applicantIds = ApplicantProfile::query()->pluck('id')->all();
        $jobPostIds = JobPost::query()->pluck('id')->all();
        $pairs = [];

        while (count($pairs) < 30 && ! empty($applicantIds) && ! empty($jobPostIds)) {
            $applicantId = fake()->randomElement($applicantIds);
            $jobPostId = fake()->randomElement($jobPostIds);
            $key = $applicantId.'-'.$jobPostId;

            if (isset($pairs[$key])) {
                continue;
            }

            $pairs[$key] = true;

            SavedJob::create([
                'applicant_id' => $applicantId,
                'job_post_id' => $jobPostId,
            ]);
        }
    }
}
