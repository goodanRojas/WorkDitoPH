<?php

namespace App\Notifications;

use App\Models\EmployerSubscription;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class EmployerSubscriptionPaymentFailedNotification extends Notification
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
            'title' => 'Subscription payment failed',
            'message' => 'Your payment for '.$this->subscription->subscriptionPlan?->name.' could not be completed.',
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
            ->subject('Subscription Payment Failed - WorkDitoPH')
            ->greeting('Hello '.$notifiable->name.',')
            ->line('We could not verify your subscription payment.')
            ->line('Please return to your WorkDitoPH subscription page to try again.')
            ->action('Review Subscription', url('/employer/subscription'));
    }
}
