<?php

namespace Database\Seeders;

use App\Models\Report;
use Illuminate\Database\Seeder;

class ReportSeeder extends Seeder
{
    /**
     * Seed reports for admin moderation views.
     */
    public function run(): void
    {
        Report::factory()->count(10)->create();
    }
}
