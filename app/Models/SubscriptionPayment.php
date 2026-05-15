<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SubscriptionPayment extends Model
{
    use HasFactory;

    protected $fillable = [
        'employer_id',
        'employer_subscription_id',
        'subscription_plan_id',
        'billing_cycle',
        'amount',
        'currency',
        'status',
        'provider',
        'provider_checkout_id',
        'provider_payment_intent_id',
        'provider_payment_id',
        'checkout_url',
        'paid_at',
        'raw_payload',
    ];

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
            'paid_at' => 'datetime',
            'raw_payload' => 'array',
        ];
    }

    public function employer(): BelongsTo
    {
        return $this->belongsTo(EmployerProfile::class, 'employer_id');
    }

    public function employerSubscription(): BelongsTo
    {
        return $this->belongsTo(EmployerSubscription::class);
    }

    public function subscriptionPlan(): BelongsTo
    {
        return $this->belongsTo(SubscriptionPlan::class);
    }
}
