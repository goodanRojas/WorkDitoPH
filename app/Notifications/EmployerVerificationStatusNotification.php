<?php

namespace App\Notifications;

use App\Models\EmployerProfile;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class EmployerVerificationStatusNotification extends Notification
{
    use Queueable;

    public function __construct(
        protected EmployerProfile $employerProfile
    ) {
    }

    public function via(object $notifiable): array
    {
        return ['database', 'broadcast', 'mail'];
    }

    public function toArray(object $notifiable): array
    {
        $status = str($this->employerProfile->verification_status)->replace('_', ' ')->title()->toString();

        return [
            'title' => 'Employer verification status updated',
            'message' => $this->employerProfile->company_name.' is now marked as '.$status.'.',
            'type' => 'verification',
            'icon' => 'shield',
            'url' => '/employer/profile',
            'created_at' => now()->toIso8601String(),
        ];
    }

    public function toBroadcast(object $notifiable): BroadcastMessage
    {
        return new BroadcastMessage($this->toArray($notifiable));
    }

    public function toMail(object $notifiable): MailMessage
    {
        $status = str($this->employerProfile->verification_status)->replace('_', ' ')->title()->toString();

        return (new MailMessage)
            ->subject('Employer Verification Update - WorkDitoPH')
            ->greeting('Hello '.$notifiable->name.',')
            ->line('Your employer verification status has been updated on WorkDitoPH.')
            ->line('Company: '.$this->employerProfile->company_name)
            ->line('Status: '.$status)
            ->action('View Employer Profile', url('/employer/profile'))
            ->line('Please log in to your WorkDitoPH employer dashboard for more details.');
    }
}
