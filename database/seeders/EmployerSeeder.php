<?php

namespace Database\Seeders;

use App\Models\EmployerProfile;
use Illuminate\Database\Seeder;

class EmployerSeeder extends Seeder
{
    /**
     * Seed employers and employer profiles.
     */
    public function run(): void
    {
        EmployerProfile::factory()->count(9)->create();
    }
}
