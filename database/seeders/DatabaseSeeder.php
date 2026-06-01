<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            AdminSeeder::class,
            RoleUserSeeder::class,
            JobCategorySeeder::class,
            SubscriptionPlanSeeder::class,
            ApplicantSeeder::class,
            EmployerSeeder::class,
            TrainingProviderSeeder::class,
            JobPostSeeder::class,
            JobApplicationSeeder::class,
            CompanyReviewSeeder::class,
            CertificationSeeder::class,
            TrainingProgramSeeder::class,
            MentorshipSessionSeeder::class,
            SavedJobSeeder::class,
            JobPostViewSeeder::class,
            JobSearchLogSeeder::class,
            EmployerSubscriptionSeeder::class,
            SubscriptionPaymentSeeder::class,
            SystemAnnouncementSeeder::class,
            ReportSeeder::class,
            AuditLogSeeder::class,
            NotificationSeeder::class,
        ]);
    }
}
