<?php

namespace Database\Seeders;

use App\Models\ApplicantProfile;
use Illuminate\Database\Seeder;

class ApplicantSeeder extends Seeder
{
    /**
     * Seed applicants and applicant profiles.
     */
    public function run(): void
    {
        ApplicantProfile::factory()->count(19)->create();
    }
}
