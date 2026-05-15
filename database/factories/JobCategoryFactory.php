<?php

namespace Database\Factories;

use App\Models\JobCategory;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<JobCategory>
 */
class JobCategoryFactory extends Factory
{
    protected $model = JobCategory::class;

    public function definition(): array
    {
        return [
            'name' => fake()->unique()->randomElement([
                'IT', 'Construction', 'Engineering', 'Hospitality', 'Sales',
                'Office Staff', 'Skilled Labor', 'Healthcare', 'Education', 'Other',
            ]),
            'description' => fake()->sentence(),
        ];
    }
}
