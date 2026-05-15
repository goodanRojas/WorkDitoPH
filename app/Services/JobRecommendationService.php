<?php

namespace App\Services;

use App\Models\ApplicantCertification;
use App\Models\ApplicantProfile;
use App\Models\JobPost;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;

class JobRecommendationService
{
    /**
     * @param  array<string, string>  $filters
     * @return array{jobs: LengthAwarePaginator, meta: array<string, mixed>}
     */
    public function searchForApplicant(?ApplicantProfile $applicantProfile, array $filters): array
    {
        $filters = $this->normalizeFilters($filters);
        $baseQuery = $this->baseQuery();

        $this->applyStructuredFilters($baseQuery, $filters);

        $query = clone $baseQuery;
        $exactMatchesCount = null;
        $broadMatchesCount = null;
        $usedRelatedResults = false;
        $usedFallbackResults = false;
        $keyword = $filters['keyword'];
        $relatedTerms = $keyword !== '' ? $this->relatedTerms($keyword) : [];

        if ($keyword !== '') {
            $exactMatchesCount = (clone $baseQuery)
                ->where(fn (Builder $builder) => $this->applyExactKeywordScope($builder, $keyword))
                ->count();

            $keywordQuery = (clone $baseQuery)
                ->where(fn (Builder $builder) => $this->applyBroadKeywordScope($builder, $keyword, $relatedTerms));

            $broadMatchesCount = (clone $keywordQuery)->count();

            if ($broadMatchesCount > 0) {
                $query = $keywordQuery;
            } else {
                $query = clone $baseQuery;
                $usedFallbackResults = true;
            }

            $usedRelatedResults = $exactMatchesCount === 0 && $broadMatchesCount > 0;
        }

        [$scoreSql, $bindings] = $this->buildScoreExpression($applicantProfile, $filters, $relatedTerms);

        $query
            ->select('job_posts.*')
            ->selectRaw("({$scoreSql}) as relevance_score", $bindings);

        $sort = $filters['sort'] ?: 'relevance';
        match ($sort) {
            'salary_high' => $query->orderByDesc('job_posts.salary_max')->orderByDesc('relevance_score')->latest('job_posts.created_at'),
            'salary_low' => $query->orderBy('job_posts.salary_min')->orderByDesc('relevance_score')->latest('job_posts.created_at'),
            'newest' => $query->latest('job_posts.created_at')->orderByDesc('relevance_score'),
            default => $query->orderByDesc('relevance_score')->latest('job_posts.created_at'),
        };

        /** @var LengthAwarePaginator $jobs */
        $jobs = $query->paginate(9)->withQueryString();

        $jobs->through(function (JobPost $jobPost) use ($applicantProfile, $filters) {
            $matchReasons = $this->buildMatchReasons($jobPost, $applicantProfile, $filters);

            return [
                ...\App\Support\UiData::job($jobPost),
                'relevanceScore' => (int) round((float) ($jobPost->relevance_score ?? 0)),
                'matchReasons' => $matchReasons,
                'matchLabel' => $this->primaryMatchLabel($matchReasons),
            ];
        });

        $message = null;
        if ($keyword !== '' && $jobs->total() > 0 && $usedRelatedResults) {
            $message = 'No exact matches found. Showing related jobs based on your search.';
        } elseif ($keyword !== '' && $jobs->total() > 0 && $usedFallbackResults) {
            $message = 'No close matches found. Showing the latest local opportunities instead.';
        }

        return [
            'jobs' => $jobs,
            'meta' => [
                'sort' => $sort,
                'exactMatchesCount' => $exactMatchesCount,
                'broadMatchesCount' => $broadMatchesCount,
                'usedRelatedResults' => $usedRelatedResults,
                'usedFallbackResults' => $usedFallbackResults,
                'message' => $message,
            ],
        ];
    }

    protected function baseQuery(): Builder
    {
        return JobPost::query()
            ->leftJoin('employer_profiles as employers', 'employers.id', '=', 'job_posts.employer_id')
            ->leftJoin('job_categories as categories', 'categories.id', '=', 'job_posts.job_category_id')
            ->with(['employer', 'jobCategory'])
            ->withCount('applications')
            ->where('job_posts.status', 'open')
            ->whereNotNull('job_posts.approved_at')
            ->where(function (Builder $builder) {
                $builder->whereNull('job_posts.application_deadline')
                    ->orWhereDate('job_posts.application_deadline', '>=', now()->toDateString());
            });
    }

    /**
     * @param  array<string, string>  $filters
     */
    protected function applyStructuredFilters(Builder $query, array $filters): void
    {
        if ($filters['category'] !== '') {
            $query->where('categories.name', $filters['category']);
        }

        if ($filters['employment_type'] !== '') {
            $query->where('job_posts.employment_type', $filters['employment_type']);
        }

        if ($filters['work_setup'] !== '') {
            $query->where('job_posts.work_setup', $filters['work_setup']);
        }
    }

    protected function applyExactKeywordScope(Builder $query, string $keyword): void
    {
        $like = '%'.$keyword.'%';

        $query
            ->whereRaw('LOWER(job_posts.title) LIKE ?', [$like])
            ->orWhereRaw('LOWER(COALESCE(categories.name, "")) LIKE ?', [$like])
            ->orWhereRaw('LOWER(COALESCE(CAST(job_posts.required_skills AS CHAR), "")) LIKE ?', [$like])
            ->orWhereRaw('LOWER(job_posts.description) LIKE ?', [$like])
            ->orWhereRaw('LOWER(COALESCE(job_posts.qualifications, "")) LIKE ?', [$like])
            ->orWhereRaw('LOWER(COALESCE(employers.company_name, "")) LIKE ?', [$like]);
    }

    /**
     * @param  array<int, string>  $relatedTerms
     */
    protected function applyBroadKeywordScope(Builder $query, string $keyword, array $relatedTerms): void
    {
        $terms = collect([$keyword, ...$relatedTerms])
            ->filter()
            ->map(fn (string $term) => Str::lower(trim($term)))
            ->unique()
            ->values();

        foreach ($terms as $index => $term) {
            $like = '%'.$term.'%';

            if ($index === 0) {
                $query
                    ->whereRaw('LOWER(job_posts.title) LIKE ?', [$like])
                    ->orWhereRaw('LOWER(job_posts.description) LIKE ?', [$like])
                    ->orWhereRaw('LOWER(COALESCE(job_posts.qualifications, "")) LIKE ?', [$like])
                    ->orWhereRaw('LOWER(COALESCE(CAST(job_posts.required_skills AS CHAR), "")) LIKE ?', [$like])
                    ->orWhereRaw('LOWER(COALESCE(categories.name, "")) LIKE ?', [$like])
                    ->orWhereRaw('LOWER(COALESCE(employers.company_name, "")) LIKE ?', [$like]);

                continue;
            }

            $query
                ->orWhereRaw('LOWER(job_posts.title) LIKE ?', [$like])
                ->orWhereRaw('LOWER(job_posts.description) LIKE ?', [$like])
                ->orWhereRaw('LOWER(COALESCE(job_posts.qualifications, "")) LIKE ?', [$like])
                ->orWhereRaw('LOWER(COALESCE(CAST(job_posts.required_skills AS CHAR), "")) LIKE ?', [$like])
                ->orWhereRaw('LOWER(COALESCE(categories.name, "")) LIKE ?', [$like]);
        }
    }

    /**
     * @param  array<string, string>  $filters
     * @param  array<int, string>  $relatedTerms
     * @return array{0: string, 1: array<int, mixed>}
     */
    protected function buildScoreExpression(?ApplicantProfile $applicantProfile, array $filters, array $relatedTerms): array
    {
        $clauses = [];
        $bindings = [];
        $keyword = $filters['keyword'];

        if ($keyword !== '') {
            $bindings[] = $keyword;
            $clauses[] = 'CASE WHEN LOWER(job_posts.title) = ? THEN 60 ELSE 0 END';

            $like = '%'.$keyword.'%';
            $bindings[] = $like;
            $clauses[] = 'CASE WHEN LOWER(job_posts.title) LIKE ? THEN 40 ELSE 0 END';

            $bindings[] = $like;
            $clauses[] = 'CASE WHEN LOWER(COALESCE(categories.name, "")) LIKE ? THEN 30 ELSE 0 END';

            $bindings[] = $like;
            $clauses[] = 'CASE WHEN LOWER(COALESCE(CAST(job_posts.required_skills AS CHAR), "")) LIKE ? THEN 30 ELSE 0 END';

            $bindings[] = $like;
            $clauses[] = 'CASE WHEN LOWER(job_posts.description) LIKE ? THEN 15 ELSE 0 END';

            $bindings[] = $like;
            $clauses[] = 'CASE WHEN LOWER(COALESCE(job_posts.qualifications, "")) LIKE ? THEN 15 ELSE 0 END';

            $bindings[] = $like;
            $clauses[] = 'CASE WHEN LOWER(COALESCE(employers.company_name, "")) LIKE ? THEN 5 ELSE 0 END';
        }

        if ($relatedTerms !== []) {
            [$titleSql, $titleBindings] = $this->orLikeExpression('LOWER(job_posts.title)', $relatedTerms);
            $bindings = [...$bindings, ...$titleBindings];
            $clauses[] = "CASE WHEN ({$titleSql}) THEN 25 ELSE 0 END";

            [$categorySql, $categoryBindings] = $this->orLikeExpression('LOWER(COALESCE(categories.name, ""))', $relatedTerms);
            [$skillSql, $skillBindings] = $this->orLikeExpression('LOWER(COALESCE(CAST(job_posts.required_skills AS CHAR), ""))', $relatedTerms);
            $bindings = [...$bindings, ...$categoryBindings, ...$skillBindings];
            $clauses[] = "CASE WHEN (({$categorySql}) OR ({$skillSql})) THEN 20 ELSE 0 END";

            [$descriptionSql, $descriptionBindings] = $this->orLikeExpression('LOWER(job_posts.description)', $relatedTerms);
            [$qualSql, $qualBindings] = $this->orLikeExpression('LOWER(COALESCE(job_posts.qualifications, ""))', $relatedTerms);
            $bindings = [...$bindings, ...$descriptionBindings, ...$qualBindings];
            $clauses[] = "CASE WHEN (({$descriptionSql}) OR ({$qualSql})) THEN 10 ELSE 0 END";
        }

        if ($filters['location'] !== '') {
            $location = $filters['location'];
            $locationLike = '%'.$location.'%';
            $bindings[] = $locationLike;
            $bindings[] = $locationLike;
            $clauses[] = 'CASE WHEN LOWER(COALESCE(job_posts.municipality, "")) LIKE ? OR LOWER(COALESCE(job_posts.location, "")) LIKE ? THEN 30 ELSE 0 END';

            $bindings[] = $locationLike;
            $bindings[] = $locationLike;
            $clauses[] = 'CASE WHEN LOWER(COALESCE(job_posts.province, "")) LIKE ? OR LOWER(COALESCE(employers.province, "")) LIKE ? THEN 15 ELSE 0 END';
        }

        if ($filters['category'] !== '') {
            $bindings[] = $filters['category'];
            $clauses[] = 'CASE WHEN LOWER(COALESCE(categories.name, "")) = ? THEN 25 ELSE 0 END';
        }

        if ($filters['employment_type'] !== '') {
            $bindings[] = $filters['employment_type'];
            $clauses[] = 'CASE WHEN LOWER(job_posts.employment_type) = ? THEN 15 ELSE 0 END';
        }

        if ($filters['work_setup'] !== '') {
            $bindings[] = $filters['work_setup'];
            $clauses[] = 'CASE WHEN LOWER(job_posts.work_setup) = ? THEN 15 ELSE 0 END';
        }

        if ($applicantProfile) {
            $skillClauses = [];
            $skillBindings = [];

            foreach (collect($applicantProfile->skills ?? [])->filter()->take(6) as $skill) {
                $term = '%'.Str::lower($skill).'%';
                $skillClauses[] = '(CASE WHEN LOWER(COALESCE(CAST(job_posts.required_skills AS CHAR), "")) LIKE ? OR LOWER(COALESCE(job_posts.qualifications, "")) LIKE ? OR LOWER(job_posts.description) LIKE ? THEN 20 ELSE 0 END)';
                array_push($skillBindings, $term, $term, $term);
            }

            if ($skillClauses !== []) {
                $bindings = [...$bindings, ...$skillBindings];
                $clauses[] = 'LEAST(('.implode(' + ', $skillClauses).'), 60)';
            }

            if (filled($applicantProfile->preferred_location)) {
                $preferredLocation = '%'.Str::lower($applicantProfile->preferred_location).'%';
                $bindings[] = $preferredLocation;
                $bindings[] = $preferredLocation;
                $clauses[] = 'CASE WHEN LOWER(COALESCE(job_posts.municipality, "")) LIKE ? OR LOWER(COALESCE(job_posts.location, "")) LIKE ? THEN 20 ELSE 0 END';
            }

            if (filled($applicantProfile->preferred_job_title)) {
                $preferredTitle = '%'.Str::lower($applicantProfile->preferred_job_title).'%';
                $bindings[] = $preferredTitle;
                $bindings[] = $preferredTitle;
                $clauses[] = 'CASE WHEN LOWER(job_posts.title) LIKE ? OR LOWER(COALESCE(categories.name, "")) LIKE ? THEN 20 ELSE 0 END';
            }

            if (filled($applicantProfile->course_or_program)) {
                $course = '%'.Str::lower($applicantProfile->course_or_program).'%';
                $bindings[] = $course;
                $bindings[] = $course;
                $clauses[] = 'CASE WHEN LOWER(COALESCE(job_posts.qualifications, "")) LIKE ? OR LOWER(job_posts.description) LIKE ? THEN 15 ELSE 0 END';
            }

            if (filled($applicantProfile->work_experience_summary)) {
                $experience = '%'.Str::lower($applicantProfile->work_experience_summary).'%';
                $bindings[] = $experience;
                $bindings[] = $experience;
                $clauses[] = 'CASE WHEN LOWER(job_posts.title) LIKE ? OR LOWER(job_posts.description) LIKE ? THEN 15 ELSE 0 END';
            }

            $certificationTerms = $this->certificationTerms($applicantProfile);
            if ($certificationTerms !== []) {
                [$certQualSql, $certQualBindings] = $this->orLikeExpression('LOWER(COALESCE(job_posts.qualifications, ""))', $certificationTerms);
                [$certDescSql, $certDescBindings] = $this->orLikeExpression('LOWER(job_posts.description)', $certificationTerms);
                $bindings = [...$bindings, ...$certQualBindings, ...$certDescBindings];
                $clauses[] = "CASE WHEN (({$certQualSql}) OR ({$certDescSql})) THEN 30 ELSE 0 END";
            }
        }

        $clauses[] = 'CASE WHEN job_posts.created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY) THEN 10 WHEN job_posts.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) THEN 5 ELSE 0 END';
        $clauses[] = 'CASE WHEN employers.verification_status = "verified" THEN 10 ELSE 0 END';

        return [implode(' + ', $clauses), $bindings];
    }

    /**
     * @param  array<string, string>  $filters
     * @return array<string, string>
     */
    protected function normalizeFilters(array $filters): array
    {
        return [
            'keyword' => Str::lower(trim((string) ($filters['keyword'] ?? ''))),
            'location' => Str::lower(trim((string) ($filters['location'] ?? ''))),
            'category' => Str::lower(trim((string) ($filters['category'] ?? ''))),
            'employment_type' => Str::lower(trim((string) ($filters['employment_type'] ?? ''))),
            'work_setup' => Str::lower(trim((string) ($filters['work_setup'] ?? ''))),
            'sort' => Str::lower(trim((string) ($filters['sort'] ?? 'relevance'))),
        ];
    }

    /**
     * @return array<int, string>
     */
    private function relatedTerms(string $keyword): array
    {
        $keyword = Str::lower(trim($keyword));

        $map = [
            'web developer' => ['software developer', 'frontend developer', 'backend developer', 'full stack developer', 'programmer', 'it', 'coding', 'laravel', 'react'],
            'programmer' => ['web developer', 'software developer', 'frontend developer', 'backend developer', 'full stack developer', 'it support', 'coding', 'laravel', 'react'],
            'driver' => ['delivery driver', 'truck driver', 'logistics', 'transport', 'vehicle', 'operator'],
            'cashier' => ['sales staff', 'store crew', 'retail', 'customer service', 'teller'],
            'teacher' => ['tutor', 'instructor', 'trainer', 'mentor'],
            'mechanic' => ['technician', 'automotive', 'maintenance', 'repair'],
            'construction' => ['laborer', 'mason', 'carpenter', 'foreman', 'welder'],
            'it' => ['programmer', 'developer', 'web developer', 'technical support', 'it support', 'software', 'react', 'laravel'],
        ];

        $terms = collect();

        foreach ($map as $base => $related) {
            if ($keyword === $base || str_contains($keyword, $base) || str_contains($base, $keyword)) {
                $terms = $terms->merge($related);
            }

            if (collect($related)->contains(fn (string $term) => $term === $keyword || str_contains($keyword, $term) || str_contains($term, $keyword))) {
                $terms = $terms->merge([$base, ...$related]);
            }
        }

        return $terms
            ->map(fn (string $term) => Str::lower(trim($term)))
            ->reject(fn (string $term) => $term === $keyword)
            ->unique()
            ->values()
            ->all();
    }

    /**
     * @param  array<int, string>  $terms
     * @return array{0: string, 1: array<int, string>}
     */
    private function orLikeExpression(string $column, array $terms): array
    {
        $clauses = [];
        $bindings = [];

        foreach ($terms as $term) {
            $clauses[] = "{$column} LIKE ?";
            $bindings[] = '%'.Str::lower($term).'%';
        }

        return [implode(' OR ', $clauses), $bindings];
    }

    /**
     * @param  array<string, string>  $filters
     * @return array<int, string>
     */
    private function buildMatchReasons(JobPost $jobPost, ?ApplicantProfile $applicantProfile, array $filters): array
    {
        $reasons = collect();
        $keyword = Str::lower($filters['keyword']);
        $jobText = Str::lower(implode(' ', [
            $jobPost->title,
            $jobPost->description,
            $jobPost->qualifications,
            $jobPost->jobCategory?->name,
            $jobPost->employer?->company_name,
            implode(' ', $jobPost->required_skills ?? []),
        ]));

        if ($keyword !== '' && str_contains($jobText, $keyword)) {
            $reasons->push('Matches your keyword');
        } elseif ($keyword !== '' && collect($this->relatedTerms($keyword))->contains(fn (string $term) => str_contains($jobText, $term))) {
            $reasons->push('Related to your search');
        }

        if ($filters['location'] !== '' && (
            str_contains(Str::lower((string) $jobPost->municipality), $filters['location'])
            || str_contains(Str::lower((string) $jobPost->location), $filters['location'])
            || str_contains(Str::lower((string) $jobPost->province), $filters['location'])
        )) {
            $reasons->push('Near your selected location');
        }

        if ($applicantProfile) {
            $profileSkills = collect($applicantProfile->skills ?? [])->map(fn (string $skill) => Str::lower($skill));
            $jobSkills = collect($jobPost->required_skills ?? [])->map(fn (string $skill) => Str::lower($skill));

            if ($profileSkills->intersect($jobSkills)->isNotEmpty()) {
                $reasons->push('Related to your skills');
            }

            if (filled($applicantProfile->preferred_job_title) && str_contains(Str::lower($jobPost->title), Str::lower($applicantProfile->preferred_job_title))) {
                $reasons->push('Matches your preferred role');
            }

            if (filled($applicantProfile->preferred_location) && str_contains(Str::lower((string) $jobPost->municipality), Str::lower($applicantProfile->preferred_location))) {
                $reasons->push('Aligned with your preferred location');
            }
        }

        if ($jobPost->created_at?->gte(now()->subDays(7))) {
            $reasons->push('Recently posted');
        }

        if ($jobPost->employer?->verification_status === 'verified') {
            $reasons->push('Verified employer');
        }

        return $reasons->unique()->take(3)->values()->all();
    }

    /**
     * @param  array<int, string>  $matchReasons
     */
    private function primaryMatchLabel(array $matchReasons): ?string
    {
        return collect($matchReasons)->first();
    }

    /**
     * @return array<int, string>
     */
    private function certificationTerms(ApplicantProfile $applicantProfile): array
    {
        /** @var Collection<int, ApplicantCertification> $certifications */
        $certifications = $applicantProfile->relationLoaded('certifications')
            ? $applicantProfile->certifications
            : $applicantProfile->certifications()->get();

        return $certifications
            ->flatMap(function (ApplicantCertification $certification) {
                return array_filter([
                    $certification->certification_name,
                    $certification->issuing_organization,
                ]);
            })
            ->map(fn (string $term) => Str::lower($term))
            ->unique()
            ->take(5)
            ->values()
            ->all();
    }
}
