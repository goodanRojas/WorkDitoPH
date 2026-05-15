<?php

namespace App\Listeners;

use App\Events\EmployerSubscriptionActivated;
use App\Notifications\EmployerSubscriptionActivatedNotification;

class SendEmployerSubscriptionActivatedNotification
{
    public function handle(EmployerSubscriptionActivated $event): void
    {
        $event->subscription->employer?->user?->notify(
            new EmployerSubscriptionActivatedNotification($event->subscription)
        );
    }
}
