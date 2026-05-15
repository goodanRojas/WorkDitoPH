<?php

namespace App\Listeners;

use App\Events\JobApplicationStatusUpdated;
use App\Notifications\ApplicantApplicationWithdrawnNotification;

class SendEmployerApplicationWithdrawnNotification
{
    public function handle(JobApplicationStatusUpdated $event): void
    {
        if ($event->newStatus !== 'withdrawn') {
            return;
        }

        $employerUser = $event->jobApplication->loadMissing('jobPost.employer.user')->jobPost?->employer?->user;

        if ($employerUser) {
            $employerUser->notify(new ApplicantApplicationWithdrawnNotification($event->jobApplication));
        }
    }
}
