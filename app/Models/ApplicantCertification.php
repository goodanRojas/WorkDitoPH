<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class ApplicantCertification extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'applicant_id',
        'training_provider_id',
        'certification_name',
        'issuing_organization',
        'certificate_number',
        'issued_date',
        'expiration_date',
        'certificate_file',
        'verification_status',
        'verified_by',
        'verified_at',
    ];

    protected function casts(): array
    {
        return [
            'issued_date' => 'date',
            'expiration_date' => 'date',
            'verified_at' => 'datetime',
            'deleted_at' => 'datetime',
        ];
    }

    public function applicant(): BelongsTo
    {
        return $this->belongsTo(ApplicantProfile::class, 'applicant_id');
    }

    public function trainingProvider(): BelongsTo
    {
        return $this->belongsTo(TrainingProviderProfile::class, 'training_provider_id');
    }

    public function verifiedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'verified_by');
    }
}
