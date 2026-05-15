<?php

namespace App\Listeners;

use App\Events\EmployerVerificationStatusUpdated;
use App\Notifications\EmployerVerificationStatusNotification;

class SendEmployerVerificationStatusNotification
{
    public function handle(EmployerVerificationStatusUpdated $event): void
    {
        $employerUser = $event->employerProfile->loadMissing('user')->user;

        if ($employerUser) {
            $employerUser->notify(new EmployerVerificationStatusNotification($event->employerProfile));
        }
    }
}
