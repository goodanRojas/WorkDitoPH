<?php

namespace Database\Factories;

use App\Models\JobCategory;
use App\Models\JobPost;
use App\Models\JobSearchLog;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<JobSearchLog>
 */
class JobSearchLogFactory extends Factory
{
    protected $model = JobSearchLog::class;

    public function definition(): array
    {
        $topJobIds = JobPost::query()
            ->where('status', 'open')
            ->inRandomOrder()
            ->limit(fake()->numberBetween(1, 5))
            ->pluck('id')
            ->values()
            ->all();

        return [
            'user_id' => fake()->boolean(80)
                ? User::query()->where('role', User::ROLE_APPLICANT)->inRandomOrder()->value('id')
                : null,
            'keyword' => fake()->optional(0.85)->randomElement([
                'office staff',
                'web developer',
                'sales associate',
                'driver',
                'electrician',
                'hotel receptionist',
                'bookkeeper',
                'customer service',
            ]),
            'location' => fake()->randomElement([
                'Cebu City',
                'Mandaue City',
                'Lapu-Lapu City',
                'Maasin City',
                'Sogod',
                'Bontoc',
                'Hinunangan',
                'Southern Leyte',
            ]),
            'category' => fake()->optional(0.7)->randomElement(JobCategory::query()->pluck('name')->all() ?: ['IT', 'Sales', 'Hospitality']),
            'employment_type' => fake()->optional(0.6)->randomElement(['full_time', 'part_time', 'contract', 'internship', 'temporary']),
            'work_setup' => fake()->optional(0.6)->randomElement(['onsite', 'remote', 'hybrid']),
            'sort' => fake()->randomElement(['relevance', 'newest', 'salary_high', 'salary_low']),
            'result_count' => fake()->numberBetween(count($topJobIds), max(count($topJobIds), 40)),
            'top_job_ids' => $topJobIds,
        ];
    }
}
