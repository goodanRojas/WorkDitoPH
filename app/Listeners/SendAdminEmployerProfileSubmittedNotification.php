<?php

namespace App\Listeners;

use App\Events\EmployerProfileSubmitted;
use App\Models\User;
use App\Notifications\NewEmployerRegistrationNotification;

class SendAdminEmployerProfileSubmittedNotification
{
    public function handle(EmployerProfileSubmitted $event): void
    {
        User::query()
            ->where('role', User::ROLE_ADMIN)
            ->where('status', 'active')
            ->get()
            ->each(fn (User $admin) => $admin->notify(new NewEmployerRegistrationNotification($event->employerProfile)));
    }
}
