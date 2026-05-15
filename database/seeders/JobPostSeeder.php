<?php

namespace Database\Seeders;

use App\Models\EmployerProfile;
use App\Models\JobCategory;
use App\Models\JobPost;
use App\Models\User;
use Illuminate\Database\Seeder;

class JobPostSeeder extends Seeder
{
    /**
     * Seed job posts for employer dashboards and public browsing.
     */
    public function run(): void
    {
        $adminId = User::query()->where('role', User::ROLE_ADMIN)->value('id');
        $categoryIds = JobCategory::query()->pluck('id');
        $employerIds = EmployerProfile::query()->pluck('id');

        JobPost::factory()->count(40)->make()->each(function (JobPost $jobPost) use ($adminId, $categoryIds, $employerIds) {
            $status = fake()->randomElement(['open', 'open', 'open', 'pending_approval', 'draft', 'closed', 'paused', 'rejected']);
            $jobPost->employer_id = $employerIds->random();
            $jobPost->job_category_id = $categoryIds->random();
            $jobPost->status = $status;
            $jobPost->is_featured = $status === 'open' && fake()->boolean(30);
            $jobPost->approved_by = in_array($status, ['open', 'closed', 'paused', 'archived'], true) ? $adminId : null;
            $jobPost->approved_at = in_array($status, ['open', 'closed', 'paused', 'archived'], true) ? now()->subDays(fake()->numberBetween(1, 45)) : null;
            $jobPost->save();
        });
    }
}
