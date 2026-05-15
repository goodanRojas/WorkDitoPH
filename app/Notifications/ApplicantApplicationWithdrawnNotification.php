<?php

namespace App\Notifications;

use App\Models\JobApplication;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ApplicantApplicationWithdrawnNotification extends Notification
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
        $applicantName = trim(($this->jobApplication->applicant?->first_name ?? '').' '.($this->jobApplication->applicant?->last_name ?? ''));

        return [
            'title' => 'Application withdrawn',
            'message' => $applicantName.' withdrew the application for '.$this->jobApplication->jobPost?->title.'.',
            'type' => 'application',
            'icon' => 'briefcase',
            'url' => '/employer/applicants',
            'application_id' => $this->jobApplication->id,
            'created_at' => now()->toIso8601String(),
        ];
    }

    public function toBroadcast(object $notifiable): BroadcastMessage
    {
        return new BroadcastMessage($this->toArray($notifiable));
    }

    public function toMail(object $notifiable): MailMessage
    {
        $applicantName = trim(($this->jobApplication->applicant?->first_name ?? '').' '.($this->jobApplication->applicant?->last_name ?? ''));

        return (new MailMessage)
            ->subject('Application Withdrawn - WorkDitoPH')
            ->greeting('Hello '.$notifiable->name.',')
            ->line('An applicant has withdrawn a submitted application.')
            ->line('Applicant: '.$applicantName)
            ->line('Job post: '.$this->jobApplication->jobPost?->title)
            ->action('Review Applicants', url('/employer/applicants'))
            ->line('Log in to your WorkDitoPH employer dashboard for updated applicant information.');
    }
}
