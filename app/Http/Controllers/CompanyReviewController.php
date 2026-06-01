<?php

namespace App\Http\Controllers;

use App\Models\CompanyReview;
use App\Models\EmployerProfile;
use App\Models\JobApplication;
use App\Notifications\SystemDatabaseNotification;
use App\Support\CompanyReviewData;
use App\Support\UiData;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class CompanyReviewController extends Controller
{
    use AuthorizesRequests;

    public function store(Request $request, JobApplication $jobApplication): RedirectResponse
    {
        $this->authorize('create', [CompanyReview::class, $jobApplication]);

        $validated = $request->validate([
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'comment' => ['nullable', 'string', 'max:1000'],
        ]);

        $review = DB::transaction(function () use ($jobApplication, $request, $validated) {
            $lockedApplication = JobApplication::query()
                ->with(['jobPost.employer.user', 'applicant.user'])
                ->lockForUpdate()
                ->findOrFail($jobApplication->id);

            $this->authorize('create', [CompanyReview::class, $lockedApplication]);

            if ($lockedApplication->status !== 'hired') {
                abort(403, 'Only hired applicants can review a company.');
            }

            if (CompanyReview::query()->where('application_id', $lockedApplication->id)->exists()) {
                abort(409, 'This hired job already has a review.');
            }

            return CompanyReview::create([
                'applicant_id' => $lockedApplication->applicant_id,
                'employer_id' => $lockedApplication->jobPost->employer_id,
                'job_id' => $lockedApplication->job_post_id,
                'application_id' => $lockedApplication->id,
                'rating' => $validated['rating'],
                'comment' => $validated['comment'] ?? null,
            ]);
        });

        $review->load(['applicant.user', 'employer.user', 'job']);

        $review->employer?->user?->notify(new SystemDatabaseNotification([
            'title' => 'New company review received',
            'message' => ($review->applicant?->first_name ?? 'An applicant').' rated '.$review->job?->title.' '.$review->rating.' out of 5 stars.',
            'type' => 'review',
            'icon' => 'star',
            'url' => '/employer/profile',
        ]));

        $request->user()->notify(new SystemDatabaseNotification([
            'title' => 'Review submitted',
            'message' => 'Thanks for sharing your experience with '.$review->employer?->company_name.'.',
            'type' => 'review',
            'icon' => 'star',
            'url' => '/applicant/dashboard',
        ]));

        return back()->with('success', 'Company review submitted successfully.');
    }

    public function update(Request $request, CompanyReview $companyReview): RedirectResponse
    {
        $this->authorize('update', $companyReview);

        if ($request->user()->isAdmin()) {
            $validated = $request->validate([
                'is_hidden' => ['required', 'boolean'],
            ]);

            $companyReview->forceFill([
                'is_hidden' => $validated['is_hidden'],
            ])->save();

            return back()->with('success', $companyReview->is_hidden ? 'Review hidden successfully.' : 'Review restored successfully.');
        }

        $validated = $request->validate([
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'comment' => ['nullable', 'string', 'max:1000'],
        ]);

        $companyReview->update($validated);

        return back()->with('success', 'Review updated successfully.');
    }

    public function destroy(CompanyReview $companyReview): RedirectResponse
    {
        $this->authorize('delete', $companyReview);

        $companyReview->delete();

        return back()->with('success', 'Review removed successfully.');
    }

    public function index(Request $request): Response
    {
        $filters = [
            'search' => $request->string('search')->toString(),
            'rating' => $request->string('rating')->toString(),
            'visibility' => $request->string('visibility')->toString(),
        ];

        $reviews = CompanyReview::query()
            ->with(['applicant.user', 'employer.user', 'job', 'application'])
            ->when($filters['search'], function ($query) use ($filters) {
                $query->where(function ($builder) use ($filters) {
                    $builder
                        ->where('comment', 'like', '%'.$filters['search'].'%')
                        ->orWhereHas('employer', fn ($employerQuery) => $employerQuery->where('company_name', 'like', '%'.$filters['search'].'%'))
                        ->orWhereHas('job', fn ($jobQuery) => $jobQuery->where('title', 'like', '%'.$filters['search'].'%'))
                        ->orWhereHas('applicant', function ($applicantQuery) use ($filters) {
                            $applicantQuery->where('first_name', 'like', '%'.$filters['search'].'%')
                                ->orWhere('last_name', 'like', '%'.$filters['search'].'%');
                        });
                });
            })
            ->when($filters['rating'], fn ($query) => $query->where('rating', (int) $filters['rating']))
            ->when($filters['visibility'] === 'visible', fn ($query) => $query->where('is_hidden', false))
            ->when($filters['visibility'] === 'hidden', fn ($query) => $query->where('is_hidden', true))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        $reviews->through(fn (CompanyReview $review) => UiData::companyReview($review, admin: true));

        return Inertia::render('Admin/CompanyReviews', [
            'reviews' => $reviews,
            'filters' => $filters,
        ]);
    }

    public function companyReviews(Request $request, EmployerProfile $employerProfile): Response
    {
        return Inertia::render('Public/CompanyReviews', [
            'company' => UiData::employer($employerProfile),
            ...CompanyReviewData::payload($request, $employerProfile),
        ]);
    }
}
