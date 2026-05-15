<?php

namespace Database\Factories;

use App\Models\EmployerProfile;
use App\Models\JobCategory;
use App\Models\JobPost;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<JobPost>
 */
class JobPostFactory extends Factory
{
    protected $model = JobPost::class;

    public function definition(): array
    {
        $title = fake()->randomElement([
            'Junior Web Developer', 'Frontend Developer', 'Backend Developer', 'Software Developer',
            'IT Support Staff', 'Office Staff', 'Sales Associate', 'Delivery Driver',
            'Truck Driver', 'Mechanical Technician', 'Customer Service Representative',
            'Bookkeeper', 'Electrician', 'Construction Laborer', 'Administrative Assistant',
            'Teacher Assistant', 'Hotel Receptionist', 'Food Service Crew',
        ]);
        $status = fake()->randomElement(['open', 'open', 'pending_approval', 'draft', 'closed', 'paused', 'rejected']);
        $requiredSkills = fake()->randomElements([
            'PHP', 'Laravel', 'React', 'MySQL', 'Customer Service', 'Sales', 'Driving',
            'Welding', 'Electrical Installation', 'Bookkeeping', 'Microsoft Office',
            'Communication', 'Heavy Equipment Operation', 'Logistics', 'Retail',
            'Teaching', 'Automotive Repair', 'Technical Support', 'JavaScript',
        ], fake()->numberBetween(2, 5));

        return [
            'employer_id' => EmployerProfile::query()->inRandomOrder()->value('id') ?? EmployerProfile::factory(),
            'job_category_id' => JobCategory::query()->inRandomOrder()->value('id') ?? JobCategory::factory(),
            'title' => $title,
            'description' => fake()->paragraphs(3, true),
            'qualifications' => fake()->paragraphs(2, true),
            'responsibilities' => fake()->paragraphs(2, true),
            'required_skills' => $requiredSkills,
            'employment_type' => fake()->randomElement(['full_time', 'part_time', 'contract', 'internship', 'temporary']),
            'work_setup' => fake()->randomElement(['onsite', 'remote', 'hybrid']),
            'salary_min' => fake()->boolean(80) ? fake()->randomFloat(2, 12000, 28000) : null,
            'salary_max' => fake()->boolean(80) ? fake()->randomFloat(2, 20000, 50000) : null,
            'salary_type' => fake()->boolean(80) ? fake()->randomElement(['monthly', 'daily', 'hourly', 'project_based']) : null,
            'location' => fake()->streetAddress(),
            'barangay' => 'Barangay '.fake()->numberBetween(1, 10),
            'municipality' => fake()->randomElement(['Maasin City', 'Sogod', 'Bontoc', 'Malitbog', 'Tomas Oppus', 'Hinunangan', 'Macrohon', 'Padre Burgos', 'Liloan', 'Saint Bernard']),
            'province' => 'Southern Leyte',
            'number_of_vacancies' => fake()->numberBetween(1, 8),
            'application_deadline' => fake()->boolean(85) ? fake()->dateTimeBetween('now', '+2 months')->format('Y-m-d') : null,
            'status' => $status,
            'is_featured' => $status === 'open' && fake()->boolean(25),
            'approved_by' => in_array($status, ['open', 'closed', 'paused', 'archived'], true) ? User::query()->where('role', User::ROLE_ADMIN)->inRandomOrder()->value('id') : null,
            'approved_at' => in_array($status, ['open', 'closed', 'paused', 'archived'], true) ? fake()->dateTimeBetween('-2 months', 'now') : null,
        ];
    }
}
