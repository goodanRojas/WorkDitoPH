<?php

namespace Database\Factories;

use App\Models\ApplicantProfile;
use App\Models\JobPost;
use App\Models\SavedJob;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SavedJob>
 */
class SavedJobFactory extends Factory
{
    protected $model = SavedJob::class;

    public function definition(): array
    {
        return [
            'applicant_id' => ApplicantProfile::query()->inRandomOrder()->value('id') ?? ApplicantProfile::factory(),
            'job_post_id' => JobPost::query()->inRandomOrder()->value('id') ?? JobPost::factory(),
        ];
    }
}
