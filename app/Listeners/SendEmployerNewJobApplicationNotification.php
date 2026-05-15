<?php

namespace App\Listeners;

use App\Events\JobApplicationSubmitted;
use App\Notifications\NewJobApplicationNotification;

class SendEmployerNewJobApplicationNotification
{
    public function handle(JobApplicationSubmitted $event): void
    {
        $employerUser = $event->jobApplication->loadMissing('jobPost.employer.user')->jobPost?->employer?->user;

        if ($employerUser) {
            $employerUser->notify(new NewJobApplicationNotification($event->jobApplication));
        }
    }
}
