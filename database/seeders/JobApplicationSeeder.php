<?php

namespace Database\Seeders;

use App\Models\ApplicantProfile;
use App\Models\JobApplication;
use App\Models\JobPost;
use Illuminate\Database\Seeder;

class JobApplicationSeeder extends Seeder
{
    /**
     * Seed job applications while respecting the unique applicant/job constraint.
     */
    public function run(): void
    {
        $applicantIds = ApplicantProfile::query()->pluck('id')->all();
        $jobPosts = JobPost::query()->pluck('id')->all();
        $pairs = [];

        while (count($pairs) < 80 && ! empty($applicantIds) && ! empty($jobPosts)) {
            $applicantId = fake()->randomElement($applicantIds);
            $jobPostId = fake()->randomElement($jobPosts);
            $key = $applicantId.'-'.$jobPostId;

            if (isset($pairs[$key])) {
                continue;
            }

            $pairs[$key] = true;

            JobApplication::factory()->create([
                'applicant_id' => $applicantId,
                'job_post_id' => $jobPostId,
            ]);
        }
    }
}
