<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class EmployerProfile extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id',
        'company_name',
        'business_type',
        'company_description',
        'company_address',
        'barangay',
        'municipality',
        'province',
        'contact_person',
        'contact_number',
        'company_email',
        'company_logo',
        'business_permit_file',
        'verification_status',
        'verified_at',
    ];

    protected function casts(): array
    {
        return [
            'verified_at' => 'datetime',
            'deleted_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function jobPosts(): HasMany
    {
        return $this->hasMany(JobPost::class, 'employer_id');
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(CompanyReview::class, 'employer_id');
    }

    public function subscriptions(): HasMany
    {
        return $this->hasMany(EmployerSubscription::class, 'employer_id');
    }

    public function subscriptionPayments(): HasMany
    {
        return $this->hasMany(SubscriptionPayment::class, 'employer_id');
    }

    public function isVerified(): bool
    {
        return $this->verification_status === 'verified';
    }

    public function activeSubscription(): ?EmployerSubscription
    {
        return $this->subscriptions()
            ->with('subscriptionPlan')
            ->where('status', 'active')
            ->latest('started_at')
            ->first();
    }
}
