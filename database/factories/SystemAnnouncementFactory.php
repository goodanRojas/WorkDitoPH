<?php

namespace Database\Factories;

use App\Models\SystemAnnouncement;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SystemAnnouncement>
 */
class SystemAnnouncementFactory extends Factory
{
    protected $model = SystemAnnouncement::class;

    public function definition(): array
    {
        $status = fake()->randomElement(['draft', 'published', 'archived']);

        return [
            'title' => fake()->sentence(4),
            'message' => fake()->paragraph(),
            'audience' => fake()->randomElement(['all', 'applicants', 'employers', 'training_providers']),
            'status' => $status,
            'published_at' => $status === 'published' ? fake()->dateTimeBetween('-1 month', 'now') : null,
            'created_by' => User::query()->where('role', User::ROLE_ADMIN)->inRandomOrder()->value('id'),
        ];
    }
}
