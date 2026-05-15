<?php

namespace Database\Seeders;

use App\Models\User;
use App\Notifications\SystemDatabaseNotification;
use Illuminate\Database\Seeder;

class NotificationSeeder extends Seeder
{
    /**
     * Seed sample database notifications for the fixed test accounts.
     */
    public function run(): void
    {
        $notifications = [
            'applicant@workditoph.test' => [
                ['title' => 'Application submitted', 'message' => 'Your application was submitted successfully.', 'type' => 'application', 'url' => '/applicant/applications'],
                ['title' => 'Application shortlisted', 'message' => 'Your application status changed to Shortlisted.', 'type' => 'review', 'url' => '/applicant/applications'],
                ['title' => 'Certification verified', 'message' => 'Your certification was verified.', 'type' => 'verification', 'url' => '/applicant/profile'],
            ],
            'employer@workditoph.test' => [
                ['title' => 'New applicant received', 'message' => 'You received a new applicant for one of your jobs.', 'type' => 'application', 'url' => '/employer/applicants'],
                ['title' => 'Job post approved', 'message' => 'Your job post was approved and is now visible.', 'type' => 'approval', 'url' => '/employer/job-posts'],
                ['title' => 'Subscription active', 'message' => 'Your employer subscription is active.', 'type' => 'billing', 'url' => '/employer/subscription'],
            ],
            'admin@workditoph.test' => [
                ['title' => 'New employer verification request', 'message' => 'An employer profile is waiting for review.', 'type' => 'verification', 'url' => '/admin/employers/verifications'],
                ['title' => 'Job post pending approval', 'message' => 'A job post is waiting for approval.', 'type' => 'approval', 'url' => '/admin/job-posts/pending'],
                ['title' => 'New report submitted', 'message' => 'A new report was submitted for moderation.', 'type' => 'announcement', 'url' => '/admin/reports'],
            ],
            'training@workditoph.test' => [
                ['title' => 'Certification review request', 'message' => 'An applicant certification is ready for provider review.', 'type' => 'verification', 'url' => '/training-provider/dashboard'],
            ],
        ];

        foreach ($notifications as $email => $items) {
            $user = User::query()->where('email', $email)->first();

            if (! $user) {
                continue;
            }

            foreach ($items as $item) {
                $user->notify(new SystemDatabaseNotification($item));
            }
        }
    }
}
