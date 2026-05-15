<?php

namespace Database\Seeders;

use App\Models\TrainingProviderProfile;
use Illuminate\Database\Seeder;

class TrainingProviderSeeder extends Seeder
{
    /**
     * Seed training providers and profiles.
     */
    public function run(): void
    {
        TrainingProviderProfile::factory()->count(2)->create();
    }
}
