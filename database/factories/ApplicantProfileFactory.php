<?php

namespace Database\Factories;

use App\Models\ApplicantProfile;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ApplicantProfile>
 */
class ApplicantProfileFactory extends Factory
{
    protected $model = ApplicantProfile::class;

    public function definition(): array
    {
        $firstName = fake()->firstName();
        $lastName = fake()->lastName();
        $locations = ['Maasin City', 'Sogod', 'Bontoc', 'Malitbog', 'Tomas Oppus', 'Hinunangan', 'Macrohon', 'Padre Burgos', 'Liloan', 'Saint Bernard'];
        $skills = fake()->randomElements([
            'PHP', 'Laravel', 'React', 'MySQL', 'Customer Service', 'Sales', 'Driving',
            'Welding', 'Electrical Installation', 'Bookkeeping', 'Microsoft Office',
            'Communication', 'Heavy Equipment Operation',
        ], fake()->numberBetween(3, 6));

        return [
            'user_id' => User::factory()->applicant(),
            'first_name' => $firstName,
            'middle_name' => fake()->boolean(40) ? fake()->lastName() : null,
            'last_name' => $lastName,
            'gender' => fake()->randomElement(['male', 'female']),
            'birthdate' => fake()->dateTimeBetween('-40 years', '-19 years')->format('Y-m-d'),
            'contact_number' => fake()->numerify('09#########'),
            'complete_address' => fake()->streetAddress(),
            'barangay' => 'Barangay '.fake()->numberBetween(1, 10),
            'municipality' => fake()->randomElement($locations),
            'province' => 'Southern Leyte',
            'education_level' => fake()->randomElement(['High School Graduate', 'Senior High School', 'College Undergraduate', 'College Graduate', 'TESDA NC Holder']),
            'school_name' => fake()->randomElement(['Southern Leyte State University', 'Saint Joseph College', 'Hinunangan National High School', 'Tomas Oppus Vocational School']),
            'course_or_program' => fake()->randomElement(['BS Information Technology', 'BSBA', 'Computer Systems Servicing NC II', 'Electrical Installation and Maintenance NC II']),
            'graduation_year' => (string) fake()->numberBetween(2008, 2025),
            'work_experience_summary' => fake()->paragraph(),
            'skills' => $skills,
            'preferred_job_title' => fake()->randomElement([
                'Junior Web Developer', 'Office Staff', 'Sales Associate', 'Backhoe Operator',
                'Mechanical Engineer', 'Customer Service Representative', 'Bookkeeper',
                'Electrician', 'Construction Worker', 'Driver', 'Hotel Receptionist',
                'Food Service Crew',
            ]),
            'preferred_location' => fake()->randomElement($locations),
            'expected_salary' => fake()->randomFloat(2, 12000, 35000),
            'resume_file' => fake()->boolean(65) ? 'resumes/'.fake()->uuid().'.pdf' : null,
            'profile_summary' => fake()->paragraph(),
            'availability_status' => fake()->randomElement(['available', 'employed', 'unavailable']),
        ];
    }
}
