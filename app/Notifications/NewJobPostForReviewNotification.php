<?php

namespace App\Notifications;

use App\Models\JobPost;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Notification;

class NewJobPostForReviewNotification extends Notification
{
    use Queueable;

    public function __construct(
        protected JobPost $jobPost
    ) {
    }

    public function via(object $notifiable): array
    {
        return ['database', 'broadcast'];
    }

    public function toArray(object $notifiable): array
    {
        $companyName = $this->jobPost->employer?->company_name ?? 'An employer';

        return [
            'title' => 'New Job Post for Review',
            'message' => $companyName.' submitted a job post: '.$this->jobPost->title,
            'type' => 'job_post_review',
            'icon' => 'briefcase',
            'url' => '/admin/job-posts/pending',
            'job_post_id' => $this->jobPost->id,
            'employer_profile_id' => $this->jobPost->employer_id,
            'created_at' => now()->toIso8601String(),
        ];
    }

    public function toBroadcast(object $notifiable): BroadcastMessage
    {
        return new BroadcastMessage($this->toArray($notifiable));
    }
}
