<?php

namespace App\Notifications;

use App\Models\EmployerSubscription;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class EmployerSubscriptionActivatedNotification extends Notification
{
    use Queueable;

    public function __construct(
        protected EmployerSubscription $subscription
    ) {
    }

    public function via(object $notifiable): array
    {
        return ['database', 'broadcast', 'mail'];
    }

    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'Subscription activated',
            'message' => 'Your '.$this->subscription->subscriptionPlan?->name.' is now active on WorkDitoPH.',
            'type' => 'billing',
            'icon' => 'credit-card',
            'url' => '/employer/subscription',
            'subscription_id' => $this->subscription->id,
            'created_at' => now()->toIso8601String(),
        ];
    }

    public function toBroadcast(object $notifiable): BroadcastMessage
    {
        return new BroadcastMessage($this->toArray($notifiable));
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Subscription Activated - WorkDitoPH')
            ->greeting('Hello '.$notifiable->name.',')
            ->line('Your employer subscription is now active.')
            ->line('Plan: '.$this->subscription->subscriptionPlan?->name)
            ->action('Open Subscription Page', url('/employer/subscription'))
            ->line('Thank you for using WorkDitoPH.');
    }
}
