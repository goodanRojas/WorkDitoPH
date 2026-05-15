<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SubscriptionPlan extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'code',
        'description',
        'price_monthly',
        'price_yearly',
        'job_post_limit',
        'featured_job_limit',
        'applicant_view_limit',
        'can_feature_jobs',
        'can_view_applicant_contacts',
        'has_basic_analytics',
        'has_advanced_analytics',
        'priority_support',
        'is_active',
        'features',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'price_monthly' => 'decimal:2',
            'price_yearly' => 'decimal:2',
            'job_post_limit' => 'integer',
            'featured_job_limit' => 'integer',
            'applicant_view_limit' => 'integer',
            'can_feature_jobs' => 'boolean',
            'can_view_applicant_contacts' => 'boolean',
            'has_basic_analytics' => 'boolean',
            'has_advanced_analytics' => 'boolean',
            'priority_support' => 'boolean',
            'is_active' => 'boolean',
            'features' => 'array',
            'sort_order' => 'integer',
        ];
    }

    public function employerSubscriptions(): HasMany
    {
        return $this->hasMany(EmployerSubscription::class);
    }

    public function subscriptionPayments(): HasMany
    {
        return $this->hasMany(SubscriptionPayment::class);
    }
}
