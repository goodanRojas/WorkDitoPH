<?php

namespace App\Events;

use App\Models\EmployerSubscription;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class EmployerSubscriptionCancelled
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public EmployerSubscription $subscription
    ) {
    }
}
