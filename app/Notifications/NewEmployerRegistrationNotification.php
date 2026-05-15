<?php

namespace App\Notifications;

use App\Models\EmployerProfile;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Notification;

class NewEmployerRegistrationNotification extends Notification
{
    use Queueable;

    public function __construct(
        protected EmployerProfile $employerProfile
    ) {
    }

    public function via(object $notifiable): array
    {
        return ['database', 'broadcast'];
    }

    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'New employer verification request',
            'message' => $this->employerProfile->company_name.' submitted employer details for review.',
            'type' => 'verification',
            'icon' => 'shield',
            'url' => '/admin/employers/verifications',
            'created_at' => now()->toIso8601String(),
        ];
    }

    public function toBroadcast(object $notifiable): BroadcastMessage
    {
        return new BroadcastMessage($this->toArray($notifiable));
    }
}
