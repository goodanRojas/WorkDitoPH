<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class ApplicantProfile extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id',
        'first_name',
        'middle_name',
        'last_name',
        'gender',
        'birthdate',
        'contact_number',
        'complete_address',
        'barangay',
        'municipality',
        'province',
        'education_level',
        'school_name',
        'course_or_program',
        'graduation_year',
        'work_experience_summary',
        'skills',
        'preferred_job_title',
        'preferred_location',
        'expected_salary',
        'resume_file',
        'profile_summary',
        'availability_status',
    ];

    protected function casts(): array
    {
        return [
            'birthdate' => 'date',
            'graduation_year' => 'integer',
            'skills' => 'array',
            'expected_salary' => 'decimal:2',
            'deleted_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function jobApplications(): HasMany
    {
        return $this->hasMany(JobApplication::class, 'applicant_id');
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(CompanyReview::class, 'applicant_id');
    }

    public function certifications(): HasMany
    {
        return $this->hasMany(ApplicantCertification::class, 'applicant_id');
    }

    public function savedJobs(): HasMany
    {
        return $this->hasMany(SavedJob::class, 'applicant_id');
    }

    public function mentorshipSessions(): HasMany
    {
        return $this->hasMany(MentorshipSession::class, 'applicant_id');
    }

    public function jobPostViews(): HasMany
    {
        return $this->hasMany(JobPostView::class, 'applicant_id');
    }

    public function profileCompletionPercentage(): int
    {
        $fields = [
            $this->first_name,
            $this->last_name,
            $this->birthdate,
            $this->contact_number,
            $this->complete_address,
            $this->municipality,
            $this->education_level,
            $this->school_name,
            $this->course_or_program,
            $this->skills,
            $this->preferred_job_title,
            $this->preferred_location,
            $this->resume_file,
            $this->profile_summary,
        ];

        $completed = collect($fields)->filter(function ($value) {
            if (is_array($value)) {
                return ! empty($value);
            }

            return ! is_null($value) && $value !== '';
        })->count();

        return (int) round(($completed / count($fields)) * 100);
    }
}
