<?php

namespace App\Events;

use App\Models\JobApplication;
use App\Models\User;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class JobApplicationStatusUpdated
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public JobApplication $jobApplication,
        public string $oldStatus,
        public ?User $actor = null,
        public ?string $newStatus = null
    ) {
        $this->newStatus ??= $this->jobApplication->status;
    }
}
