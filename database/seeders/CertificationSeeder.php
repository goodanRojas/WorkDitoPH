<?php

namespace Database\Seeders;

use App\Models\ApplicantCertification;
use App\Models\ApplicantProfile;
use App\Models\TrainingProviderProfile;
use App\Models\User;
use Illuminate\Database\Seeder;

class CertificationSeeder extends Seeder
{
    /**
     * Seed applicant certifications.
     */
    public function run(): void
    {
        $applicantIds = ApplicantProfile::query()->pluck('id')->all();
        $trainingProviderIds = TrainingProviderProfile::query()->pluck('id')->all();
        $adminId = User::query()->where('role', User::ROLE_ADMIN)->value('id');

        ApplicantCertification::factory()->count(30)->make()->each(function (ApplicantCertification $certification) use ($applicantIds, $trainingProviderIds, $adminId) {
            $certification->applicant_id = fake()->randomElement($applicantIds);
            $certification->training_provider_id = fake()->boolean(60) && ! empty($trainingProviderIds)
                ? fake()->randomElement($trainingProviderIds)
                : null;

            if ($certification->verification_status !== 'pending') {
                $certification->verified_by = $adminId;
                $certification->verified_at = now()->subDays(fake()->numberBetween(1, 180));
            }

            $certification->save();
        });
    }
}
