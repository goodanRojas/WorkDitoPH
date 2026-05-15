<?php

namespace App\Events;

use App\Models\User;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class JobSearchPerformed
{
    use Dispatchable, SerializesModels;

    /**
     * @param  array<string, string>  $filters
     * @param  array<int, int>  $topJobIds
     */
    public function __construct(
        public User $user,
        public array $filters,
        public int $resultCount,
        public array $topJobIds = [],
    ) {
    }
}
