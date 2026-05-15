<?php

namespace Database\Factories;

use App\Models\JobPost;
use App\Models\Report;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Report>
 */
class ReportFactory extends Factory
{
    protected $model = Report::class;

    public function definition(): array
    {
        $status = fake()->randomElement(['pending', 'reviewed', 'resolved', 'dismissed']);
        $jobPost = JobPost::query()->inRandomOrder()->first();

        return [
            'reporter_user_id' => User::query()->whereIn('role', [User::ROLE_APPLICANT, User::ROLE_EMPLOYER])->inRandomOrder()->value('id') ?? User::factory(),
            'reportable_type' => JobPost::class,
            'reportable_id' => $jobPost?->id ?? JobPost::factory(),
            'reason' => fake()->randomElement(['Fake posting', 'Misleading salary', 'Duplicate listing', 'Suspicious employer']),
            'description' => fake()->paragraph(),
            'status' => $status,
            'reviewed_by' => $status !== 'pending' ? User::query()->where('role', User::ROLE_ADMIN)->inRandomOrder()->value('id') : null,
            'reviewed_at' => $status !== 'pending' ? fake()->dateTimeBetween('-3 weeks', 'now') : null,
        ];
    }
}
