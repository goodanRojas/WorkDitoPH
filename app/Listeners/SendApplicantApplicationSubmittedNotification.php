<?php

namespace App\Listeners;

use App\Events\JobApplicationSubmitted;
use App\Notifications\ApplicationSubmittedNotification;

class SendApplicantApplicationSubmittedNotification
{
    public function handle(JobApplicationSubmitted $event): void
    {
        $applicantUser = $event->jobApplication->loadMissing('applicant.user')->applicant?->user;

        if ($applicantUser) {
            $applicantUser->notify(new ApplicationSubmittedNotification($event->jobApplication));
        }
    }
}
