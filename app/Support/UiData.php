<?php

namespace App\Support;

use App\Models\ApplicantCertification;
use App\Models\CompanyReview;
use App\Models\EmployerProfile;
use App\Models\JobApplication;
use App\Models\JobPost;
use App\Models\SubscriptionPlan;
use App\Models\SystemAnnouncement;
use App\Models\TrainingProgram;
use App\Models\User;
use Illuminate\Notifications\DatabaseNotification;
use Illuminate\Support\Str;

class UiData
{
    public static function label(?string $value): string
    {
        if (! $value) {
            return '';
        }

        return Str::of($value)->replace('_', ' ')->title()->toString();
    }

    /**
     * @param  array<int, int>  $savedJobIds
     * @param  array<int, int>  $appliedJobIds
     * @return array<string, mixed>
     */
    public static function job(JobPost $job, array $savedJobIds = [], array $appliedJobIds = []): array
    {
        return [
            'id' => $job->id,
            'title' => $job->title,
            'company' => $job->employer?->company_name ?? 'Employer',
            'companyId' => $job->employer_id,
            'companyReviewsUrl' => $job->employer_id ? '/companies/'.$job->employer_id.'/reviews' : null,
            'companyDescription' => $job->employer?->company_description,
            'municipality' => $job->municipality,
            'province' => $job->province,
            'location' => $job->location,
            'category' => $job->jobCategory?->name ?? 'Other',
            'employmentType' => self::label($job->employment_type),
            'workSetup' => self::label($job->work_setup),
            'salaryMin' => $job->salary_min,
            'salaryMax' => $job->salary_max,
            'salaryType' => $job->salary_type ? self::label($job->salary_type) : null,
            'description' => $job->description,
            'qualifications' => $job->qualifications,
            'responsibilities' => $job->responsibilities,
            'skills' => $job->required_skills ?? [],
            'featured' => $job->is_featured,
            'status' => self::label($job->status),
            'postedAt' => $job->created_at?->diffForHumans(),
            'applicationDeadline' => $job->application_deadline?->toDateString(),
            'applicantsCount' => $job->applications_count ?? $job->applications?->count() ?? 0,
            'saved' => in_array($job->id, $savedJobIds, true),
            'applied' => in_array($job->id, $appliedJobIds, true),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function application(JobApplication $application): array
    {
        $canWithdraw = ! in_array($application->status, ['hired', 'rejected', 'withdrawn'], true);

        return [
            'id' => $application->id,
            'name' => $application->jobPost?->employer?->company_name ?? 'Employer',
            'applicantName' => trim(($application->applicant?->first_name ?? '').' '.($application->applicant?->last_name ?? '')),
            'appliedJob' => $application->jobPost?->title ?? 'Job Post',
            'jobPostId' => $application->job_post_id,
            'location' => $application->applicant?->municipality ?? $application->jobPost?->municipality,
            'status' => self::label($application->status),
            'statusRaw' => $application->status,
            'dateApplied' => $application->applied_at?->format('M d, Y') ?? $application->created_at?->format('M d, Y'),
            'timeline' => self::timeline($application->status),
            'skills' => $application->applicant?->skills ?? [],
            'certifications' => $application->applicant?->certifications->pluck('certification_name')->take(2)->values()->all() ?? [],
            'resumeFile' => $application->resume_file,
            'employerNotes' => $application->employer_notes,
            'email' => $application->applicant?->user?->email,
            'phone' => $application->applicant?->user?->phone,
            'summary' => $application->applicant?->profile_summary,
            'coverLetter' => $application->cover_letter,
            'reviewedAt' => $application->reviewed_at?->format('M d, Y h:i A'),
            'canWithdraw' => $canWithdraw,
            'detailsUrl' => '/applicant/applications/'.$application->id,
            'withdrawUrl' => $canWithdraw ? '/applicant/applications/'.$application->id.'/withdraw' : null,
            'reviewStatus' => $application->review ? 'Reviewed' : 'Not reviewed',
            'reviewStoreUrl' => '/applicant/applications/'.$application->id.'/reviews',
            'review' => $application->review ? self::companyReview($application->review) : null,
        ];
    }

    /**
     * @return array<int, string>
     */
    public static function timeline(string $status): array
    {
        $steps = [
            'submitted' => ['Submitted'],
            'under_review' => ['Submitted', 'Under Review'],
            'shortlisted' => ['Submitted', 'Under Review', 'Shortlisted'],
            'interview' => ['Submitted', 'Under Review', 'Shortlisted', 'Interview'],
            'hired' => ['Submitted', 'Under Review', 'Shortlisted', 'Interview', 'Hired'],
            'rejected' => ['Submitted', 'Under Review', 'Rejected'],
            'withdrawn' => ['Submitted', 'Withdrawn'],
        ];

        return $steps[$status] ?? ['Submitted'];
    }

    /**
     * @return array<string, mixed>
     */
    public static function employer(EmployerProfile $employer, ?string $planName = null): array
    {
        return [
            'id' => $employer->id,
            'companyName' => $employer->company_name,
            'contactPerson' => $employer->contact_person,
            'contactNumber' => $employer->contact_number,
            'verificationStatus' => self::label($employer->verification_status),
            'verificationStatusRaw' => $employer->verification_status,
            'municipality' => $employer->municipality,
            'province' => $employer->province,
            'plan' => $planName ?? optional($employer->subscriptions->sortByDesc('started_at')->first()?->subscriptionPlan)->name ?? 'No Plan',
            'companyEmail' => $employer->company_email,
            'businessPermitFile' => $employer->business_permit_file,
            'companyDescription' => $employer->company_description,
            'businessType' => $employer->business_type,
            'companyAddress' => $employer->company_address,
            'companyLogo' => $employer->company_logo,
            'reviewsUrl' => '/companies/'.$employer->id.'/reviews',
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function companyReview(CompanyReview $review, bool $admin = false): array
    {
        $firstName = trim((string) ($review->applicant?->first_name ?? ''));
        $lastInitial = $review->applicant?->last_name ? Str::substr($review->applicant->last_name, 0, 1).'.' : '';
        $displayName = trim($firstName.' '.$lastInitial) ?: 'Anonymous applicant';

        $data = [
            'id' => $review->id,
            'rating' => $review->rating,
            'comment' => $review->comment,
            'applicantName' => $displayName,
            'companyName' => $review->employer?->company_name,
            'companyId' => $review->employer_id,
            'jobTitle' => $review->job?->title,
            'jobId' => $review->job_id,
            'applicationId' => $review->application_id,
            'isHidden' => $review->is_hidden,
            'createdAt' => $review->created_at?->format('M d, Y'),
            'createdAtHuman' => $review->created_at?->diffForHumans(),
        ];

        if ($admin) {
            $data['applicantFullName'] = trim(($review->applicant?->first_name ?? '').' '.($review->applicant?->last_name ?? '')) ?: 'Applicant';
            $data['applicantEmail'] = $review->applicant?->user?->email;
            $data['statusLabel'] = $review->is_hidden ? 'Hidden' : 'Visible';
        }

        return $data;
    }

    /**
     * @return array<string, mixed>
     */
    public static function companyReviewSummary(EmployerProfile $employer): array
    {
        $baseQuery = $employer->reviews()->visible();
        $total = (clone $baseQuery)->count();
        $average = $total > 0 ? (float) (clone $baseQuery)->avg('rating') : 0.0;
        $counts = (clone $baseQuery)
            ->selectRaw('rating, count(*) as total')
            ->groupBy('rating')
            ->pluck('total', 'rating');

        $breakdown = collect([5, 4, 3, 2, 1])
            ->map(fn (int $rating) => [
                'rating' => $rating,
                'count' => (int) ($counts[$rating] ?? 0),
                'percentage' => $total > 0 ? round(((int) ($counts[$rating] ?? 0) / $total) * 100) : 0,
            ])
            ->values()
            ->all();

        return [
            'average' => round($average, 1),
            'averageLabel' => number_format($average, 1),
            'total' => $total,
            'breakdown' => $breakdown,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function user(User $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => self::label($user->role),
            'roleRaw' => $user->role,
            'status' => self::label($user->status),
            'statusRaw' => $user->status,
            'joined' => $user->created_at?->format('M d, Y'),
            'phone' => $user->phone,
            'address' => $user->address,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function notification(DatabaseNotification $notification): array
    {
        return [
            'id' => $notification->id,
            'title' => $notification->data['title'] ?? 'Notification',
            'message' => $notification->data['message'] ?? '',
            'type' => $notification->data['type'] ?? 'system',
            'icon' => $notification->data['icon'] ?? 'bell',
            'url' => $notification->data['url'] ?? null,
            'read' => $notification->read_at !== null,
            'timeAgo' => $notification->created_at?->diffForHumans(),
            'created_at' => $notification->created_at?->toIso8601String(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function plan(SubscriptionPlan $plan, bool $current = false): array
    {
        return [
            'id' => $plan->id,
            'name' => $plan->name,
            'code' => $plan->code,
            'description' => $plan->description,
            'priceMonthly' => $plan->price_monthly > 0 ? 'PHP '.number_format((float) $plan->price_monthly, 0).'/mo' : 'Free',
            'priceYearly' => $plan->price_yearly > 0 ? 'PHP '.number_format((float) $plan->price_yearly, 0).'/yr' : 'Free',
            'featured' => in_array($plan->code, ['business', 'premium'], true),
            'features' => $plan->features ?? [],
            'current' => $current,
            'jobPostLimit' => $plan->job_post_limit,
            'featuredJobLimit' => $plan->featured_job_limit,
            'applicantViewLimit' => $plan->applicant_view_limit,
            'canFeatureJobs' => $plan->can_feature_jobs,
            'canViewApplicantContacts' => $plan->can_view_applicant_contacts,
            'hasAnalytics' => $plan->has_basic_analytics || $plan->has_advanced_analytics,
            'prioritySupport' => $plan->priority_support,
            'priceMonthlyValue' => (float) $plan->price_monthly,
            'priceYearlyValue' => (float) $plan->price_yearly,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function certification(ApplicantCertification $certification): array
    {
        return [
            'id' => $certification->id,
            'name' => $certification->certification_name,
            'status' => self::label($certification->verification_status),
            'organization' => $certification->issuing_organization,
            'issuedDate' => $certification->issued_date?->format('M d, Y'),
            'provider' => $certification->trainingProvider?->provider_name,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function announcement(SystemAnnouncement $announcement): array
    {
        return [
            'id' => $announcement->id,
            'title' => $announcement->title,
            'message' => $announcement->message,
            'status' => self::label($announcement->status),
            'audience' => self::label($announcement->audience),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function trainingProgram(TrainingProgram $program): array
    {
        return [
            'id' => $program->id,
            'title' => $program->title,
            'status' => self::label($program->status),
            'municipality' => $program->municipality,
            'duration' => $program->duration,
            'skillCategory' => $program->skill_category,
            'slots' => $program->available_slots,
        ];
    }
}
