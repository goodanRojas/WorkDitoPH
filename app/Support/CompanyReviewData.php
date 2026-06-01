<?php

namespace App\Support;

use App\Models\CompanyReview;
use App\Models\EmployerProfile;
use Illuminate\Http\Request;

class CompanyReviewData
{
    /**
     * @return array<string, mixed>
     */
    public static function payload(Request $request, EmployerProfile $employerProfile, int $perPage = 8): array
    {
        $filters = [
            'sort' => $request->string('sort')->toString() ?: 'newest',
            'rating' => $request->string('rating')->toString(),
        ];

        $reviews = $employerProfile->reviews()
            ->visible()
            ->with(['applicant.user', 'job'])
            ->when($filters['rating'], fn ($query) => $query->where('rating', (int) $filters['rating']));

        match ($filters['sort']) {
            'highest' => $reviews->orderByDesc('rating')->latest(),
            'lowest' => $reviews->orderBy('rating')->latest(),
            'oldest' => $reviews->oldest(),
            default => $reviews->latest(),
        };

        $paginatedReviews = $reviews->paginate($perPage)->withQueryString();
        $paginatedReviews->through(fn (CompanyReview $review) => UiData::companyReview($review));

        return [
            'reviewSummary' => UiData::companyReviewSummary($employerProfile),
            'reviews' => $paginatedReviews,
            'reviewFilters' => $filters,
        ];
    }
}
