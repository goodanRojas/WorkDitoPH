<?php

namespace Database\Factories;

use App\Models\ApplicantProfile;
use App\Models\CompanyReview;
use App\Models\JobApplication;
use App\Models\JobPost;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<CompanyReview>
 */
class CompanyReviewFactory extends Factory
{
    protected $model = CompanyReview::class;

    public function definition(): array
    {
        $application = JobApplication::query()
            ->where('status', 'hired')
            ->whereDoesntHave('review')
            ->with('jobPost.employer')
            ->inRandomOrder()
            ->first();

        if (! $application) {
            $application = $this->makeHiredApplication()->load('jobPost.employer');
        }

        $rating = fake()->randomElement([3, 4, 4, 4, 5, 5, 5]);

        return [
            'applicant_id' => $application->applicant_id,
            'employer_id' => $application->jobPost->employer_id,
            'job_id' => $application->job_post_id,
            'application_id' => $application->id,
            'rating' => $rating,
            'comment' => fake()->randomElement([
                'The hiring process was clear and the company communicated updates on time.',
                'Interview scheduling was smooth, and the team explained the role well.',
                'The company was professional and gave helpful onboarding instructions.',
                'Good workplace experience so far. The supervisors were approachable.',
                'Application updates were fast, and the job details matched the actual work.',
                'The team was respectful during the interview and easy to coordinate with.',
                'Overall a positive experience with fair expectations and clear next steps.',
                null,
            ]),
            'is_hidden' => fake()->boolean(8),
        ];
    }

    private function makeHiredApplication(): JobApplication
    {
        $applicantIds = ApplicantProfile::query()->pluck('id')->all();
        $jobPostIds = JobPost::query()->pluck('id')->all();

        if (empty($applicantIds)) {
            $applicantIds[] = ApplicantProfile::factory()->create()->id;
        }

        if (empty($jobPostIds)) {
            $jobPostIds[] = JobPost::factory()->create()->id;
        }

        $usedPairs = JobApplication::query()
            ->get(['applicant_id', 'job_post_id'])
            ->mapWithKeys(fn (JobApplication $application) => [
                $application->applicant_id.'-'.$application->job_post_id => true,
            ]);

        for ($attempt = 0; $attempt < 100; $attempt++) {
            $applicantId = fake()->randomElement($applicantIds);
            $jobPostId = fake()->randomElement($jobPostIds);
            $key = $applicantId.'-'.$jobPostId;

            if ($usedPairs->has($key)) {
                continue;
            }

            return JobApplication::factory()->create([
                'applicant_id' => $applicantId,
                'job_post_id' => $jobPostId,
                'status' => 'hired',
                'reviewed_at' => fake()->dateTimeBetween('-45 days', 'now'),
                'employer_notes' => 'Applicant successfully hired after final interview.',
            ]);
        }

        return JobApplication::factory()->create([
            'applicant_id' => ApplicantProfile::factory()->create()->id,
            'job_post_id' => fake()->randomElement($jobPostIds),
            'status' => 'hired',
            'reviewed_at' => fake()->dateTimeBetween('-45 days', 'now'),
            'employer_notes' => 'Applicant successfully hired after final interview.',
        ]);
    }
}
