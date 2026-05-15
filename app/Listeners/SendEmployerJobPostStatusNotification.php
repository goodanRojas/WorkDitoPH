<?php

namespace App\Listeners;

use App\Events\JobPostStatusUpdated;
use App\Notifications\JobPostStatusUpdatedNotification;

class SendEmployerJobPostStatusNotification
{
    public function handle(JobPostStatusUpdated $event): void
    {
        $employerUser = $event->jobPost->loadMissing('employer.user')->employer?->user;

        if ($employerUser) {
            $employerUser->notify(new JobPostStatusUpdatedNotification($event->jobPost));
        }
    }
}
