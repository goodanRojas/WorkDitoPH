<?php

namespace Database\Seeders;

use App\Models\JobPost;
use App\Models\JobPostView;
use Illuminate\Database\Seeder;

class JobPostViewSeeder extends Seeder
{
    /**
     * Seed job post view activity for analytics-style dashboard data.
     */
    public function run(): void
    {
        if (JobPost::query()->doesntExist()) {
            return;
        }

        JobPostView::factory()->count(160)->create();
    }
}
