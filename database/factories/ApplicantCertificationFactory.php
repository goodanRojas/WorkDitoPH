<?php

namespace Database\Factories;

use App\Models\ApplicantCertification;
use App\Models\ApplicantProfile;
use App\Models\TrainingProviderProfile;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ApplicantCertification>
 */
class ApplicantCertificationFactory extends Factory
{
    protected $model = ApplicantCertification::class;

    public function definition(): array
    {
        $status = fake()->randomElement(['pending', 'verified', 'rejected']);

        return [
            'applicant_id' => ApplicantProfile::query()->inRandomOrder()->value('id') ?? ApplicantProfile::factory(),
            'training_provider_id' => fake()->boolean(60)
                ? (TrainingProviderProfile::query()->inRandomOrder()->value('id') ?? TrainingProviderProfile::factory())
                : null,
            'certification_name' => fake()->randomElement([
                'National Certificate II in Computer Systems Servicing',
                'Shielded Metal Arc Welding NC II',
                'Driving NC II',
                'Electrical Installation and Maintenance NC II',
                'Bookkeeping NC III',
                'Food and Beverage Services NC II',
                'Heavy Equipment Operation NC II',
            ]),
            'issuing_organization' => fake()->randomElement(['TESDA', 'Southern Leyte Skills Center', 'Private Training Institute']),
            'certificate_number' => strtoupper(fake()->bothify('NC-####-????')),
            'issued_date' => fake()->dateTimeBetween('-3 years', '-1 month')->format('Y-m-d'),
            'expiration_date' => fake()->boolean(25) ? fake()->dateTimeBetween('+6 months', '+3 years')->format('Y-m-d') : null,
            'certificate_file' => fake()->boolean(75) ? 'certificates/'.fake()->uuid().'.pdf' : null,
            'verification_status' => $status,
            'verified_by' => $status !== 'pending' ? User::query()->where('role', User::ROLE_ADMIN)->inRandomOrder()->value('id') : null,
            'verified_at' => $status !== 'pending' ? fake()->dateTimeBetween('-6 months', 'now') : null,
        ];
    }
}
