<?php

namespace Database\Factories;

use App\Models\ApplicantProfile;
use App\Models\MentorshipSession;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<MentorshipSession>
 */
class MentorshipSessionFactory extends Factory
{
    protected $model = MentorshipSession::class;

    public function definition(): array
    {
        return [
            'applicant_id' => ApplicantProfile::query()->inRandomOrder()->value('id') ?? ApplicantProfile::factory(),
            'mentor_user_id' => User::query()->whereIn('role', [User::ROLE_ADMIN, User::ROLE_TRAINING_PROVIDER])->inRandomOrder()->value('id'),
            'title' => fake()->randomElement(['Resume Review Session', 'Career Guidance Coaching', 'Interview Preparation']),
            'description' => fake()->sentence(),
            'scheduled_at' => fake()->dateTimeBetween('-2 weeks', '+2 weeks'),
            'status' => fake()->randomElement(['requested', 'scheduled', 'completed', 'cancelled']),
            'notes' => fake()->boolean(50) ? fake()->paragraph() : null,
        ];
    }
}
