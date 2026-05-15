<?php

namespace App\Notifications;

use App\Models\JobPost;
use App\Support\UiData;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class RecommendedJobsAvailableNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(
        protected JobPost $jobPost
    ) {
    }

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'Recommended Job Available',
            'message' => 'A new job matching your profile is available: '.$this->jobPost->title.'.',
            'type' => 'recommended_job',
            'icon' => 'briefcase',
            'url' => '/applicant/jobs?job='.$this->jobPost->id,
            'job_post_id' => $this->jobPost->id,
            'status' => UiData::label($this->jobPost->status),
        ];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage())
            ->subject('A Recommended Job is Available - WorkDitoPH')
            ->line('A new job matching your profile is now available on WorkDitoPH.')
            ->action('View Job', url('/applicant/jobs?job='.$this->jobPost->id));
    }
}
