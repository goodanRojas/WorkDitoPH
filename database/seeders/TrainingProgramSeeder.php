<?php

namespace Database\Seeders;

use App\Models\TrainingProgram;
use App\Models\TrainingProviderProfile;
use Illuminate\Database\Seeder;

class TrainingProgramSeeder extends Seeder
{
    /**
     * Seed training programs.
     */
    public function run(): void
    {
        $providerIds = TrainingProviderProfile::query()->pluck('id')->all();

        TrainingProgram::factory()->count(10)->make()->each(function (TrainingProgram $program) use ($providerIds) {
            $program->training_provider_id = fake()->randomElement($providerIds);
            $program->save();
        });
    }
}
