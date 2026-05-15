<?php

namespace App\Listeners;

use App\Events\EmployerSubscriptionPaymentFailed;
use App\Notifications\EmployerSubscriptionPaymentFailedNotification;

class SendEmployerSubscriptionPaymentFailedNotification
{
    public function handle(EmployerSubscriptionPaymentFailed $event): void
    {
        $event->subscription->employer?->user?->notify(
            new EmployerSubscriptionPaymentFailedNotification($event->subscription)
        );
    }
}
