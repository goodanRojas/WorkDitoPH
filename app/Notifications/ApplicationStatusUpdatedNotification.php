<?php

namespace App\Notifications;

use App\Models\JobApplication;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ApplicationStatusUpdatedNotification extends Notification
{
    use Queueable;

    public function __construct(
        protected JobApplication $jobApplication
    ) {
    }

    public function via(object $notifiable): array
    {
        return ['database', 'broadcast', 'mail'];
    }

    public function toArray(object $notifiable): array
    {
        $status = str($this->jobApplication->status)->replace('_', ' ')->title()->toString();

        return [
            'title' => 'Application status updated',
            'message' => 'Your application for '.$this->jobApplication->jobPost?->title.' is now '.$status.'.',
            'type' => 'application',
            'icon' => 'briefcase',
            'url' => '/applicant/applications',
            'created_at' => now()->toIso8601String(),
        ];
    }

    public function toBroadcast(object $notifiable): BroadcastMessage
    {
        return new BroadcastMessage($this->toArray($notifiable));
    }

    public function toMail(object $notifiable): MailMessage
    {
        $status = str($this->jobApplication->status)->replace('_', ' ')->title()->toString();

        return (new MailMessage)
            ->subject('Application Status Updated - WorkDitoPH')
            ->greeting('Hello '.$notifiable->name.',')
            ->line('Your application status has been updated on WorkDitoPH.')
            ->line('Job post: '.$this->jobApplication->jobPost?->title)
            ->line('New status: '.$status)
            ->action('View Applications', url('/applicant/applications'))
            ->line('Please log in to your WorkDitoPH applicant dashboard for more details.');
    }
}
