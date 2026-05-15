<?php

namespace App\Listeners;

use App\Events\EmployerSubscriptionActivated;
use App\Models\User;
use App\Notifications\AdminSubscriptionPaymentReceivedNotification;

class SendAdminSubscriptionPaymentReceivedNotification
{
    public function handle(EmployerSubscriptionActivated $event): void
    {
        User::query()
            ->where('role', User::ROLE_ADMIN)
            ->where('status', 'active')
            ->get()
            ->each(fn (User $admin) => $admin->notify(
                new AdminSubscriptionPaymentReceivedNotification($event->subscription, $event->payment)
            ));
    }
}
