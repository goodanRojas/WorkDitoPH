<?php

namespace Database\Factories;

use App\Models\TrainingProviderProfile;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<TrainingProviderProfile>
 */
class TrainingProviderProfileFactory extends Factory
{
    protected $model = TrainingProviderProfile::class;

    public function definition(): array
    {
        $providers = [
            'TESDA Southern Leyte Training Center',
            'Maasin LGU Skills Hub',
            'Saint Bernard Community Training Institute',
            'Southern Leyte Maritime Skills Center',
        ];
        $locations = ['Maasin City', 'Sogod', 'Bontoc', 'Hinunangan', 'Saint Bernard'];

        return [
            'user_id' => User::factory()->trainingProvider(),
            'provider_name' => fake()->randomElement($providers).' '.fake()->unique()->bothify('##'),
            'provider_type' => fake()->randomElement(['TESDA', 'LGU', 'school', 'private_center', 'other']),
            'description' => fake()->paragraph(),
            'address' => fake()->streetAddress(),
            'barangay' => 'Barangay '.fake()->numberBetween(1, 10),
            'municipality' => fake()->randomElement($locations),
            'province' => 'Southern Leyte',
            'contact_number' => fake()->numerify('09#########'),
            'email' => fake()->unique()->companyEmail(),
            'verification_status' => fake()->randomElement(['pending', 'verified', 'rejected']),
            'verified_at' => fake()->boolean(50) ? fake()->dateTimeBetween('-4 months', 'now') : null,
        ];
    }
}
