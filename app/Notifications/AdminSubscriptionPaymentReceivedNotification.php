<?php

namespace App\Notifications;

use App\Models\EmployerSubscription;
use App\Models\SubscriptionPayment;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Notification;

class AdminSubscriptionPaymentReceivedNotification extends Notification
{
    use Queueable;

    public function __construct(
        protected EmployerSubscription $subscription,
        protected ?SubscriptionPayment $payment = null
    ) {
    }

    public function via(object $notifiable): array
    {
        return ['database', 'broadcast'];
    }

    public function toArray(object $notifiable): array
    {
        $companyName = $this->subscription->employer?->company_name ?? 'An employer';

        return [
            'title' => 'Subscription payment received',
            'message' => $companyName.' activated '.$this->subscription->subscriptionPlan?->name.'.',
            'type' => 'billing',
            'icon' => 'credit-card',
            'url' => '/admin/subscriptions',
            'subscription_id' => $this->subscription->id,
            'payment_id' => $this->payment?->id,
            'created_at' => now()->toIso8601String(),
        ];
    }

    public function toBroadcast(object $notifiable): BroadcastMessage
    {
        return new BroadcastMessage($this->toArray($notifiable));
    }
}
