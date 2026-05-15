<?php

namespace App\Events;

use App\Models\EmployerSubscription;
use App\Models\SubscriptionPayment;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class EmployerSubscriptionPaymentFailed
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public EmployerSubscription $subscription,
        public SubscriptionPayment $payment
    ) {
    }
}
