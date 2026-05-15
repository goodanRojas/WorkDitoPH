<?php

namespace Database\Factories;

use App\Models\ApplicantProfile;
use App\Models\JobApplication;
use App\Models\JobPost;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<JobApplication>
 */
class JobApplicationFactory extends Factory
{
    protected $model = JobApplication::class;

    public function definition(): array
    {
        $appliedAt = fake()->dateTimeBetween('-45 days', 'now');
        $status = fake()->randomElement(['submitted', 'under_review', 'shortlisted', 'interview', 'hired', 'rejected', 'withdrawn']);

        return [
            'job_post_id' => JobPost::query()->inRandomOrder()->value('id') ?? JobPost::factory(),
            'applicant_id' => ApplicantProfile::query()->inRandomOrder()->value('id') ?? ApplicantProfile::factory(),
            'cover_letter' => fake()->paragraph(),
            'resume_file' => fake()->boolean(50) ? 'resumes/'.fake()->uuid().'.pdf' : null,
            'status' => $status,
            'applied_at' => $appliedAt,
            'reviewed_at' => $status !== 'submitted' ? fake()->dateTimeBetween($appliedAt, 'now') : null,
            'employer_notes' => $status !== 'submitted' ? fake()->sentence() : null,
        ];
    }
}
