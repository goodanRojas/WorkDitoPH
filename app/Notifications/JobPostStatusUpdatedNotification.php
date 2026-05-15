<?php

namespace App\Notifications;

use App\Models\JobPost;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class JobPostStatusUpdatedNotification extends Notification
{
    use Queueable;

    public function __construct(
        protected JobPost $jobPost
    ) {
    }

    public function via(object $notifiable): array
    {
        return ['database', 'broadcast', 'mail'];
    }

    public function toArray(object $notifiable): array
    {
        $status = str($this->jobPost->status)->replace('_', ' ')->title()->toString();

        return [
            'title' => 'Job post status updated',
            'message' => $this->jobPost->title.' is now '.$status.'.',
            'type' => 'approval',
            'icon' => 'briefcase',
            'url' => '/employer/job-posts',
            'created_at' => now()->toIso8601String(),
        ];
    }

    public function toBroadcast(object $notifiable): BroadcastMessage
    {
        return new BroadcastMessage($this->toArray($notifiable));
    }

    public function toMail(object $notifiable): MailMessage
    {
        $status = str($this->jobPost->status)->replace('_', ' ')->title()->toString();

        return (new MailMessage)
            ->subject('Job Post Status Updated - WorkDitoPH')
            ->greeting('Hello '.$notifiable->name.',')
            ->line('One of your job posts has been reviewed on WorkDitoPH.')
            ->line('Job post: '.$this->jobPost->title)
            ->line('Status: '.$status)
            ->action('Manage Job Posts', url('/employer/job-posts'))
            ->line('Please log in to your WorkDitoPH employer dashboard for details.');
    }
}
