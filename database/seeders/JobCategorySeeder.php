<?php

namespace Database\Seeders;

use App\Models\JobCategory;
use Illuminate\Database\Seeder;

class JobCategorySeeder extends Seeder
{
    /**
     * Seed the application's job categories.
     */
    public function run(): void
    {
        $categories = [
            'IT',
            'Construction',
            'Engineering',
            'Hospitality',
            'Sales',
            'Office Staff',
            'Skilled Labor',
            'Healthcare',
            'Education',
            'Other',
        ];

        foreach ($categories as $category) {
            JobCategory::updateOrCreate(
                ['name' => $category],
                ['description' => $category.' opportunities in Southern Leyte.']
            );
        }
    }
}
