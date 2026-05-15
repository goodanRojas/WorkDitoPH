<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class JobSearchLog extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'keyword',
        'location',
        'category',
        'employment_type',
        'work_setup',
        'sort',
        'result_count',
        'top_job_ids',
    ];

    protected function casts(): array
    {
        return [
            'result_count' => 'integer',
            'top_job_ids' => 'array',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
