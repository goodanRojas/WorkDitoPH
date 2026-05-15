<?php

namespace Database\Seeders;

use App\Models\SystemAnnouncement;
use Illuminate\Database\Seeder;

class SystemAnnouncementSeeder extends Seeder
{
    /**
     * Seed system announcements.
     */
    public function run(): void
    {
        SystemAnnouncement::factory()->count(5)->create();
    }
}
