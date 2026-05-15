<?php

namespace Database\Factories;

use App\Models\TrainingProgram;
use App\Models\TrainingProviderProfile;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<TrainingProgram>
 */
class TrainingProgramFactory extends Factory
{
    protected $model = TrainingProgram::class;

    public function definition(): array
    {
        $start = fake()->dateTimeBetween('-1 month', '+2 months');

        return [
            'training_provider_id' => TrainingProviderProfile::query()->inRandomOrder()->value('id') ?? TrainingProviderProfile::factory(),
            'title' => fake()->randomElement([
                'Basic Web Development Bootcamp',
                'Hospitality Service Excellence',
                'Electrical Installation Refresher',
                'Welding Skills Enhancement',
                'Customer Service Readiness Program',
            ]),
            'description' => fake()->paragraph(),
            'skill_category' => fake()->randomElement(['IT', 'Hospitality', 'Electrical', 'Construction', 'Customer Service']),
            'duration' => fake()->randomElement(['2 weeks', '1 month', '6 weeks', '3 months']),
            'location' => fake()->streetAddress(),
            'barangay' => 'Barangay '.fake()->numberBetween(1, 10),
            'municipality' => fake()->randomElement(['Maasin City', 'Sogod', 'Hinunangan', 'Saint Bernard']),
            'province' => 'Southern Leyte',
            'start_date' => $start->format('Y-m-d'),
            'end_date' => fake()->dateTimeBetween($start, (clone $start)->modify('+3 months'))->format('Y-m-d'),
            'available_slots' => fake()->numberBetween(10, 35),
            'status' => fake()->randomElement(['upcoming', 'ongoing', 'completed', 'cancelled']),
        ];
    }
}
