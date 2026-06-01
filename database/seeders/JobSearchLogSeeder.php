<?php

namespace Database\Seeders;

use App\Models\JobPost;
use App\Models\JobSearchLog;
use Illuminate\Database\Seeder;

class JobSearchLogSeeder extends Seeder
{
    /**
     * Seed realistic applicant job-search activity.
     */
    public function run(): void
    {
        if (JobPost::query()->doesntExist()) {
            return;
        }

        JobSearchLog::factory()->count(60)->create();
    }
}
