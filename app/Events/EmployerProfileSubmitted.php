<?php

namespace App\Events;

use App\Models\EmployerProfile;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class EmployerProfileSubmitted
{
    use Dispatchable, SerializesModels;

    public function __construct(
        public EmployerProfile $employerProfile
    ) {
    }
}
