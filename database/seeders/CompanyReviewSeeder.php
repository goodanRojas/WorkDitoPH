<?php

namespace Database\Seeders;

use App\Models\ApplicantProfile;
use App\Models\CompanyReview;
use App\Models\JobApplication;
use App\Models\JobPost;
use Illuminate\Database\Seeder;

class CompanyReviewSeeder extends Seeder
{
    /**
     * Seed company reviews only for valid hired applications.
     */
    public function run(): void
    {
        $hiredApplications = JobApplication::query()
            ->where('status', 'hired')
            ->whereDoesntHave('review')
            ->with('jobPost.employer')
            ->inRandomOrder()
            ->limit(18)
            ->get();

        if ($hiredApplications->count() < 10) {
            $this->createMissingHiredApplications(10 - $hiredApplications->count());

            $hiredApplications = JobApplication::query()
                ->where('status', 'hired')
                ->whereDoesntHave('review')
                ->with('jobPost.employer')
                ->inRandomOrder()
                ->limit(18)
                ->get();
        }

        $hiredApplications->each(function (JobApplication $application) {
            CompanyReview::factory()->create([
                'applicant_id' => $application->applicant_id,
                'employer_id' => $application->jobPost->employer_id,
                'job_id' => $application->job_post_id,
                'application_id' => $application->id,
            ]);
        });
    }

    private function createMissingHiredApplications(int $count): void
    {
        $applicantIds = ApplicantProfile::query()->pluck('id')->all();
        $jobPostIds = JobPost::query()->pluck('id')->all();

        if (empty($applicantIds) || empty($jobPostIds)) {
            return;
        }

        $usedPairs = JobApplication::query()
            ->get(['applicant_id', 'job_post_id'])
            ->mapWithKeys(fn (JobApplication $application) => [
                $application->applicant_id.'-'.$application->job_post_id => true,
            ]);

        $created = 0;
        $attempts = 0;

        while ($created < $count && $attempts < 500) {
            $attempts++;
            $applicantId = fake()->randomElement($applicantIds);
            $jobPostId = fake()->randomElement($jobPostIds);
            $key = $applicantId.'-'.$jobPostId;

            if ($usedPairs->has($key)) {
                continue;
            }

            $usedPairs->put($key, true);

            JobApplication::factory()->create([
                'applicant_id' => $applicantId,
                'job_post_id' => $jobPostId,
                'status' => 'hired',
                'reviewed_at' => fake()->dateTimeBetween('-60 days', 'now'),
                'employer_notes' => 'Applicant accepted the job offer.',
            ]);

            $created++;
        }
    }
}
