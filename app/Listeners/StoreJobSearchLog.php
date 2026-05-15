<?php

namespace App\Listeners;

use App\Events\JobSearchPerformed;
use App\Models\JobSearchLog;

class StoreJobSearchLog
{
    public function handle(JobSearchPerformed $event): void
    {
        JobSearchLog::create([
            'user_id' => $event->user->id,
            'keyword' => $event->filters['keyword'] ?? null,
            'location' => $event->filters['location'] ?? null,
            'category' => $event->filters['category'] ?? null,
            'employment_type' => $event->filters['employment_type'] ?? null,
            'work_setup' => $event->filters['work_setup'] ?? null,
            'sort' => $event->filters['sort'] ?? 'relevance',
            'result_count' => $event->resultCount,
            'top_job_ids' => $event->topJobIds,
        ]);
    }
}
