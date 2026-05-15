<?php

namespace Database\Seeders;

use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Database\Seeder;

class AuditLogSeeder extends Seeder
{
    /**
     * Seed recent audit logs for admin monitoring pages.
     */
    public function run(): void
    {
        $adminId = User::query()->where('role', User::ROLE_ADMIN)->value('id');

        $entries = [
            ['action' => 'approved_employer', 'table_name' => 'employer_profiles', 'record_id' => 1],
            ['action' => 'approved_job_post', 'table_name' => 'job_posts', 'record_id' => 2],
            ['action' => 'published_announcement', 'table_name' => 'system_announcements', 'record_id' => 1],
            ['action' => 'reviewed_report', 'table_name' => 'reports', 'record_id' => 3],
            ['action' => 'updated_user_status', 'table_name' => 'users', 'record_id' => 4],
        ];

        foreach ($entries as $entry) {
            AuditLog::create([
                'user_id' => $adminId,
                'action' => $entry['action'],
                'table_name' => $entry['table_name'],
                'record_id' => $entry['record_id'],
                'old_values' => null,
                'new_values' => ['status' => 'updated'],
                'ip_address' => '127.0.0.1',
                'user_agent' => 'DatabaseSeeder',
                'created_at' => now()->subDays(fake()->numberBetween(1, 14)),
                'updated_at' => now(),
            ]);
        }
    }
}
