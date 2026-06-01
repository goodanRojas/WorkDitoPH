<?php

namespace Database\Factories;

use App\Models\ApplicantProfile;
use App\Models\JobPost;
use App\Models\JobPostView;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<JobPostView>
 */
class JobPostViewFactory extends Factory
{
    protected $model = JobPostView::class;

    public function definition(): array
    {
        return [
            'job_post_id' => JobPost::query()->inRandomOrder()->value('id') ?? JobPost::factory(),
            'applicant_id' => fake()->boolean(75)
                ? (ApplicantProfile::query()->inRandomOrder()->value('id') ?? ApplicantProfile::factory())
                : null,
            'ip_address' => fake()->ipv4(),
            'user_agent' => fake()->randomElement([
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0',
                'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/124.0 Mobile',
                'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
            ]),
            'viewed_at' => fake()->dateTimeBetween('-45 days', 'now'),
        ];
    }
}
