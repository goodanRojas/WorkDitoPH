<?php

namespace App\Providers;

use App\Events\EmployerProfileSubmitted;
use App\Events\EmployerSubscriptionActivated;
use App\Events\EmployerSubscriptionPaymentFailed;
use App\Events\EmployerVerificationStatusUpdated;
use App\Events\JobApplicationStatusUpdated;
use App\Events\JobApplicationSubmitted;
use App\Events\JobSearchPerformed;
use App\Events\JobPostStatusUpdated;
use App\Listeners\SendAdminSubscriptionPaymentReceivedNotification;
use App\Listeners\SendAdminEmployerProfileSubmittedNotification;
use App\Listeners\SendApplicantApplicationStatusUpdatedNotification;
use App\Listeners\SendApplicantApplicationSubmittedNotification;
use App\Listeners\StoreJobSearchLog;
use App\Listeners\SendEmployerApplicationWithdrawnNotification;
use App\Listeners\SendEmployerSubscriptionActivatedNotification;
use App\Listeners\SendEmployerSubscriptionPaymentFailedNotification;
use App\Listeners\SendEmployerJobPostStatusNotification;
use App\Listeners\SendEmployerNewJobApplicationNotification;
use App\Listeners\SendEmployerVerificationStatusNotification;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        Event::listen(JobApplicationSubmitted::class, SendApplicantApplicationSubmittedNotification::class);
        Event::listen(JobApplicationSubmitted::class, SendEmployerNewJobApplicationNotification::class);
        Event::listen(JobApplicationStatusUpdated::class, SendApplicantApplicationStatusUpdatedNotification::class);
        Event::listen(JobApplicationStatusUpdated::class, SendEmployerApplicationWithdrawnNotification::class);
        Event::listen(JobSearchPerformed::class, StoreJobSearchLog::class);
        Event::listen(EmployerProfileSubmitted::class, SendAdminEmployerProfileSubmittedNotification::class);
        Event::listen(EmployerVerificationStatusUpdated::class, SendEmployerVerificationStatusNotification::class);
        Event::listen(JobPostStatusUpdated::class, SendEmployerJobPostStatusNotification::class);
        Event::listen(EmployerSubscriptionActivated::class, SendEmployerSubscriptionActivatedNotification::class);
        Event::listen(EmployerSubscriptionActivated::class, SendAdminSubscriptionPaymentReceivedNotification::class);
        Event::listen(EmployerSubscriptionPaymentFailed::class, SendEmployerSubscriptionPaymentFailedNotification::class);
    }
}
