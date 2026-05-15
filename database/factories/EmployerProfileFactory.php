<?php

namespace Database\Factories;

use App\Models\EmployerProfile;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<EmployerProfile>
 */
class EmployerProfileFactory extends Factory
{
    protected $model = EmployerProfile::class;

    public function definition(): array
    {
        $companies = [
            'Southern Leyte Builders',
            'Maasin Tech Solutions',
            'Sogod Retail Mart',
            'Malitbog Construction Services',
            'Macrohon Beach Resort',
            'Tomas Oppus Hardware',
            'Hinunangan Food House',
            'Padre Burgos Diving Resort',
        ];
        $locations = ['Maasin City', 'Sogod', 'Bontoc', 'Malitbog', 'Tomas Oppus', 'Hinunangan', 'Macrohon', 'Padre Burgos'];

        return [
            'user_id' => User::factory()->employer(),
            'company_name' => fake()->randomElement($companies).' '.fake()->unique()->bothify('##'),
            'business_type' => fake()->randomElement(['Construction', 'Technology', 'Retail', 'Hospitality', 'Food Services', 'Engineering']),
            'company_description' => fake()->paragraph(),
            'company_address' => fake()->streetAddress(),
            'barangay' => 'Barangay '.fake()->numberBetween(1, 10),
            'municipality' => fake()->randomElement($locations),
            'province' => 'Southern Leyte',
            'contact_person' => fake()->name(),
            'contact_number' => fake()->numerify('09#########'),
            'company_email' => fake()->unique()->companyEmail(),
            'company_logo' => fake()->boolean(50) ? 'company-logos/'.fake()->uuid().'.png' : null,
            'business_permit_file' => 'business-permits/'.fake()->uuid().'.pdf',
            'verification_status' => fake()->randomElement(['pending', 'verified', 'rejected']),
            'verified_at' => fake()->boolean(55) ? fake()->dateTimeBetween('-5 months', 'now') : null,
        ];
    }
}
