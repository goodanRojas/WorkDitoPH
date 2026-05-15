<?php

namespace App\Listeners;

use App\Events\JobApplicationStatusUpdated;
use App\Notifications\ApplicationStatusUpdatedNotification;

class SendApplicantApplicationStatusUpdatedNotification
{
    public function handle(JobApplicationStatusUpdated $event): void
    {
        $applicantUser = $event->jobApplication->loadMissing('applicant.user')->applicant?->user;

        if ($applicantUser) {
            $applicantUser->notify(new ApplicationStatusUpdatedNotification($event->jobApplication));
        }
    }
}
