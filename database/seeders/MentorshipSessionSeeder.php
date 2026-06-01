<?php

namespace Database\Seeders;

use App\Models\ApplicantProfile;
use App\Models\MentorshipSession;
use App\Models\User;
use Illuminate\Database\Seeder;

class MentorshipSessionSeeder extends Seeder
{
    /**
     * Seed applicant mentorship and career guidance sessions.
     */
    public function run(): void
    {
        if (ApplicantProfile::query()->doesntExist()) {
            return;
        }

        $mentorIds = User::query()
            ->whereIn('role', [User::ROLE_ADMIN, User::ROLE_TRAINING_PROVIDER])
            ->pluck('id')
            ->all();

        MentorshipSession::factory()
            ->count(18)
            ->state(fn () => [
                'mentor_user_id' => empty($mentorIds) ? null : fake()->randomElement($mentorIds),
            ])
            ->create();
    }
}
