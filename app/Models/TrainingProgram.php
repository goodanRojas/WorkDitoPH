<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class TrainingProgram extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'training_provider_id',
        'title',
        'description',
        'skill_category',
        'duration',
        'location',
        'barangay',
        'municipality',
        'province',
        'start_date',
        'end_date',
        'available_slots',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'end_date' => 'date',
            'available_slots' => 'integer',
            'deleted_at' => 'datetime',
        ];
    }

    public function trainingProvider(): BelongsTo
    {
        return $this->belongsTo(TrainingProviderProfile::class, 'training_provider_id');
    }
}
