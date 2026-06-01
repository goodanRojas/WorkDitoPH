<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class JobPost extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'employer_id',
        'job_category_id',
        'title',
        'description',
        'qualifications',
        'responsibilities',
        'required_skills',
        'employment_type',
        'work_setup',
        'salary_min',
        'salary_max',
        'salary_type',
        'location',
        'barangay',
        'municipality',
        'province',
        'number_of_vacancies',
        'application_deadline',
        'status',
        'is_featured',
        'approved_by',
        'approved_at',
    ];

    protected function casts(): array
    {
        return [
            'required_skills' => 'array',
            'salary_min' => 'decimal:2',
            'salary_max' => 'decimal:2',
            'number_of_vacancies' => 'integer',
            'application_deadline' => 'date',
            'is_featured' => 'boolean',
            'approved_at' => 'datetime',
            'deleted_at' => 'datetime',
        ];
    }

    public function employer(): BelongsTo
    {
        return $this->belongsTo(EmployerProfile::class, 'employer_id');
    }

    public function jobCategory(): BelongsTo
    {
        return $this->belongsTo(JobCategory::class);
    }

    public function approvedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    public function applications(): HasMany
    {
        return $this->hasMany(JobApplication::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(CompanyReview::class, 'job_id');
    }

    public function savedJobs(): HasMany
    {
        return $this->hasMany(SavedJob::class);
    }

    public function views(): HasMany
    {
        return $this->hasMany(JobPostView::class);
    }

    public function isOpen(): bool
    {
        $deadlineValid = is_null($this->application_deadline)
            || $this->application_deadline->isToday()
            || $this->application_deadline->isFuture();

        return $this->status === 'open' && $deadlineValid;
    }
}
