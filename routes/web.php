<?php

use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminEmployerVerificationController;
use App\Http\Controllers\Admin\AdminJobPostApprovalController;
use App\Http\Controllers\Admin\AdminNotificationController;
use App\Http\Controllers\Admin\AdminSettingsController;
use App\Http\Controllers\Admin\AdminSubscriptionController;
use App\Http\Controllers\Admin\AdminUserController;
use App\Http\Controllers\CompanyReviewController;
use App\Http\Controllers\Applicant\ApplicantApplicationController;
use App\Http\Controllers\Applicant\ApplicantDashboardController;
use App\Http\Controllers\Applicant\ApplicantJobController;
use App\Http\Controllers\Applicant\ApplicantNotificationController;
use App\Http\Controllers\Applicant\ApplicantProfileController;
use App\Http\Controllers\Applicant\ApplicantSettingsController;
use App\Http\Controllers\Applicant\SavedJobController;
use App\Http\Controllers\Employer\EmployerApplicantController;
use App\Http\Controllers\Employer\EmployerDashboardController;
use App\Http\Controllers\Employer\EmployerJobPostController;
use App\Http\Controllers\Employer\EmployerNotificationController;
use App\Http\Controllers\Employer\EmployerProfileController;
use App\Http\Controllers\Employer\EmployerSettingsController;
use App\Http\Controllers\Employer\EmployerSubscriptionController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Public\LandingController;
use App\Http\Controllers\Public\PublicJobController;
use App\Http\Controllers\TrainingProvider\TrainingProviderDashboardController;
use App\Http\Controllers\TrainingProvider\TrainingProviderProfileController;
use App\Http\Controllers\Webhooks\PayMongoWebhookController;
use App\Support\AuthRedirector;
use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken;
use Illuminate\Support\Facades\Route;

Route::get('/', [LandingController::class, 'index'])->name('home');
Route::get('/jobs', [PublicJobController::class, 'index'])->name('jobs.index');
Route::get('/jobs/{jobPost}', [PublicJobController::class, 'show'])->name('jobs.show');
Route::get('/companies/{employerProfile}/reviews', [CompanyReviewController::class, 'companyReviews'])->name('companies.reviews');

Route::middleware('auth')->get('/dashboard', function () {
    return redirect()->route(AuthRedirector::redirectRouteName(request()->user()));
})->name('dashboard');

Route::middleware(['auth', 'role:applicant', 'profile.completed'])->prefix('applicant')->name('applicant.')->group(function () {
    Route::get('/dashboard', [ApplicantDashboardController::class, 'index'])->name('dashboard');
    Route::get('/jobs', [ApplicantJobController::class, 'index'])->name('jobs.index');
    Route::get('/jobs/{jobPost}', [ApplicantJobController::class, 'show'])->name('jobs.show');
    Route::post('/jobs/{jobPost}/save', [ApplicantJobController::class, 'save'])->name('jobs.save');
    Route::delete('/jobs/{jobPost}/save', [ApplicantJobController::class, 'unsave'])->name('jobs.unsave');
    Route::post('/jobs/{jobPost}/apply', [ApplicantJobController::class, 'apply'])->name('jobs.apply');
    Route::get('/applications', [ApplicantApplicationController::class, 'index'])->name('applications.index');
    Route::get('/applications/{jobApplication}', [ApplicantApplicationController::class, 'show'])->name('applications.show');
    Route::patch('/applications/{jobApplication}/withdraw', [ApplicantApplicationController::class, 'withdraw'])->name('applications.withdraw');
    Route::post('/applications/{jobApplication}/reviews', [CompanyReviewController::class, 'store'])->name('reviews.store');
    Route::get('/saved-jobs', [SavedJobController::class, 'index'])->name('saved-jobs.index');
    Route::get('/notifications', [ApplicantNotificationController::class, 'index'])->name('notifications');
});

Route::middleware(['auth', 'role:applicant'])->prefix('applicant')->name('applicant.')->group(function () {
    Route::get('/profile', [ApplicantProfileController::class, 'edit'])->name('profile');
    Route::put('/profile', [ApplicantProfileController::class, 'update'])->name('profile.update');
    Route::get('/settings', [ApplicantSettingsController::class, 'edit'])->name('settings');
    Route::put('/settings/profile', [ApplicantSettingsController::class, 'updateProfile'])->name('settings.profile.update');
    Route::put('/settings/account', [ApplicantSettingsController::class, 'updateAccount'])->name('settings.account.update');
    Route::put('/settings/password', [ApplicantSettingsController::class, 'updatePassword'])->name('settings.password.update');
});

Route::middleware(['auth', 'role:employer', 'profile.completed'])->prefix('employer')->name('employer.')->group(function () {
    Route::get('/dashboard', [EmployerDashboardController::class, 'index'])->name('dashboard');
    Route::get('/job-posts', [EmployerJobPostController::class, 'index'])->name('job-posts.index');
    Route::get('/job-posts/create', [EmployerJobPostController::class, 'create'])->name('job-posts.create');
    Route::post('/job-posts', [EmployerJobPostController::class, 'store'])->name('job-posts.store');
    Route::get('/job-posts/{jobPost}', [EmployerJobPostController::class, 'show'])->name('job-posts.show');
    Route::get('/job-posts/{jobPost}/edit', [EmployerJobPostController::class, 'edit'])->name('job-posts.edit');
    Route::put('/job-posts/{jobPost}', [EmployerJobPostController::class, 'update'])->name('job-posts.update');
    Route::get('/job-posts/{jobPost}/applicants', [EmployerJobPostController::class, 'applicants'])->name('job-posts.applicants');
    Route::patch('/job-posts/{jobPost}/submit-for-approval', [EmployerJobPostController::class, 'submitForApproval'])->name('job-posts.submit-for-approval');
    Route::patch('/job-posts/{jobPost}/pause', [EmployerJobPostController::class, 'pause'])->name('job-posts.pause');
    Route::patch('/job-posts/{jobPost}/close', [EmployerJobPostController::class, 'close'])->name('job-posts.close');
    Route::patch('/job-posts/{jobPost}/reopen', [EmployerJobPostController::class, 'reopen'])->name('job-posts.reopen');
    Route::get('/applicants', [EmployerApplicantController::class, 'index'])->name('applicants.index');
    Route::patch('/applications/{jobApplication}/status', [EmployerApplicantController::class, 'updateStatus'])->name('applications.status.update');
    Route::get('/subscription', [EmployerSubscriptionController::class, 'index'])->name('subscription.index');
    Route::post('/subscription/plans/{subscriptionPlan}/checkout', [EmployerSubscriptionController::class, 'checkout'])->name('subscription.checkout');
    Route::post('/subscription/plans/{subscriptionPlan}/activate-free', [EmployerSubscriptionController::class, 'activateFreePlan'])->name('subscription.activate-free');
    Route::post('/subscription/cancel', [EmployerSubscriptionController::class, 'cancel'])->name('subscription.cancel');
    Route::get('/subscription/success', [EmployerSubscriptionController::class, 'success'])->name('subscription.success');
    Route::get('/subscription/failed', [EmployerSubscriptionController::class, 'failed'])->name('subscription.failed');
    Route::post('/subscription/payments/{subscriptionPayment}/simulate-success', [EmployerSubscriptionController::class, 'simulateSuccess'])->name('subscription.payments.simulate-success');
    Route::get('/notifications', [EmployerNotificationController::class, 'index'])->name('notifications');
});

Route::middleware(['auth', 'role:employer'])->prefix('employer')->name('employer.')->group(function () {
    Route::get('/profile', [EmployerProfileController::class, 'edit'])->name('profile');
    Route::put('/profile', [EmployerProfileController::class, 'update'])->name('profile.update');
    Route::get('/profile/files/{field}/preview', [EmployerProfileController::class, 'previewFile'])->name('profile.files.preview');
    Route::get('/profile/files/{field}/download', [EmployerProfileController::class, 'downloadFile'])->name('profile.files.download');
    Route::get('/settings', [EmployerSettingsController::class, 'edit'])->name('settings');
    Route::put('/settings/company', [EmployerSettingsController::class, 'updateCompany'])->name('settings.company.update');
    Route::put('/settings/account', [EmployerSettingsController::class, 'updateAccount'])->name('settings.account.update');
    Route::put('/settings/password', [EmployerSettingsController::class, 'updatePassword'])->name('settings.password.update');
});

Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
    Route::get('/users', [AdminUserController::class, 'index'])->name('users.index');
    Route::patch('/users/{user}/status', [AdminUserController::class, 'updateStatus'])->name('users.status.update');
    Route::get('/employers/verifications', [AdminEmployerVerificationController::class, 'index'])->name('employers.verifications');
    Route::patch('/employers/{employerProfile}/approve', [AdminEmployerVerificationController::class, 'approve'])->name('employers.approve');
    Route::patch('/employers/{employerProfile}/reject', [AdminEmployerVerificationController::class, 'reject'])->name('employers.reject');
    Route::get('/job-posts/pending', [AdminJobPostApprovalController::class, 'index'])->name('job-posts.pending');
    Route::patch('/job-posts/{jobPost}/approve', [AdminJobPostApprovalController::class, 'approve'])->name('job-posts.approve');
    Route::patch('/job-posts/{jobPost}/reject', [AdminJobPostApprovalController::class, 'reject'])->name('job-posts.reject');
    Route::get('/notifications', [AdminNotificationController::class, 'index'])->name('notifications');
    Route::get('/settings', [AdminSettingsController::class, 'edit'])->name('settings');
    Route::put('/settings/profile', [AdminSettingsController::class, 'updateProfile'])->name('settings.profile.update');
    Route::put('/settings/account', [AdminSettingsController::class, 'updateAccount'])->name('settings.account.update');
    Route::put('/settings/password', [AdminSettingsController::class, 'updatePassword'])->name('settings.password.update');
    Route::get('/subscriptions', [AdminSubscriptionController::class, 'index'])->name('subscriptions.index');
    Route::patch('/subscriptions/{employerSubscription}/cancel', [AdminSubscriptionController::class, 'cancel'])->name('subscriptions.cancel');
    Route::patch('/subscription-payments/{subscriptionPayment}/mark-paid', [AdminSubscriptionController::class, 'markPaid'])->name('subscription-payments.mark-paid');
    Route::get('/reviews', [CompanyReviewController::class, 'index'])->name('reviews.index');
    Route::patch('/reviews/{companyReview}', [CompanyReviewController::class, 'update'])->name('reviews.update');
    Route::delete('/reviews/{companyReview}', [CompanyReviewController::class, 'destroy'])->name('reviews.destroy');
});

Route::middleware(['auth', 'role:training_provider', 'profile.completed'])->prefix('training-provider')->name('training-provider.')->group(function () {
    Route::get('/dashboard', [TrainingProviderDashboardController::class, 'index'])->name('dashboard');
});

Route::middleware(['auth', 'role:training_provider'])->prefix('training-provider')->name('training-provider.')->group(function () {
    Route::get('/profile', [TrainingProviderProfileController::class, 'edit'])->name('profile');
});

Route::middleware('auth')->group(function () {
    Route::patch('/notifications/{notification}/read', [NotificationController::class, 'markAsRead'])->name('notifications.read');
    Route::patch('/notifications/read-all', [NotificationController::class, 'markAllAsRead'])->name('notifications.read-all');
    Route::delete('/notifications/{notification}', [NotificationController::class, 'destroy'])->name('notifications.destroy');
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';

Route::post('/webhooks/paymongo', [PayMongoWebhookController::class, 'handle'])
    ->withoutMiddleware([VerifyCsrfToken::class])
    ->name('webhooks.paymongo');
