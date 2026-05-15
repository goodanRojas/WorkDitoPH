<?php

namespace Database\Seeders;

use App\Models\AdminProfile;
use App\Models\ApplicantProfile;
use App\Models\EmployerProfile;
use App\Models\TrainingProviderProfile;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class RoleUserSeeder extends Seeder
{
    /**
     * Seed the application's fixed test accounts.
     */
    public function run(): void
    {
        $admin = User::updateOrCreate(
            ['email' => 'admin@workditoph.test'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('password'),
                'role' => User::ROLE_ADMIN,
                'status' => 'active',
                'email_verified_at' => now(),
            ]
        );

        AdminProfile::updateOrCreate(
            ['user_id' => $admin->id],
            [
                'first_name' => 'Admin',
                'last_name' => 'User',
                'contact_number' => '09171234567',
                'position' => 'Platform Administrator',
            ]
        );

        $applicant = User::updateOrCreate(
            ['email' => 'applicant@workditoph.test'],
            [
                'name' => 'Applicant User',
                'password' => Hash::make('password'),
                'role' => User::ROLE_APPLICANT,
                'status' => 'active',
                'email_verified_at' => now(),
            ]
        );

        ApplicantProfile::updateOrCreate(
            ['user_id' => $applicant->id],
            [
                'first_name' => 'Applicant',
                'last_name' => 'User',
                'contact_number' => '09171234568',
                'municipality' => 'Maasin City',
                'province' => 'Southern Leyte',
                'skills' => ['PHP', 'Laravel', 'React', 'MySQL'],
                'preferred_job_title' => 'Junior Web Developer',
                'preferred_location' => 'Maasin City',
                'availability_status' => 'available',
                'education_level' => 'College Graduate',
                'school_name' => 'Southern Leyte State University',
                'course_or_program' => 'BS Information Technology',
                'graduation_year' => '2024',
                'profile_summary' => 'Entry-level applicant with strong interest in local tech opportunities.',
            ]
        );

        $employer = User::updateOrCreate(
            ['email' => 'employer@workditoph.test'],
            [
                'name' => 'Employer User',
                'password' => Hash::make('password'),
                'role' => User::ROLE_EMPLOYER,
                'status' => 'active',
                'email_verified_at' => now(),
            ]
        );

        EmployerProfile::updateOrCreate(
            ['user_id' => $employer->id],
            [
                'company_name' => 'Maasin Tech Solutions',
                'business_type' => 'Technology',
                'company_description' => 'Local software and digital services provider.',
                'municipality' => 'Maasin City',
                'province' => 'Southern Leyte',
                'contact_person' => 'Carla Mendoza',
                'contact_number' => '09171234569',
                'company_email' => 'careers@maasintech.test',
                'business_permit_file' => 'business-permits/fixed-employer.pdf',
                'verification_status' => 'verified',
                'verified_at' => now()->subDays(15),
            ]
        );

        $trainingProvider = User::updateOrCreate(
            ['email' => 'training@workditoph.test'],
            [
                'name' => 'Training Provider User',
                'password' => Hash::make('password'),
                'role' => User::ROLE_TRAINING_PROVIDER,
                'status' => 'active',
                'email_verified_at' => now(),
            ]
        );

        TrainingProviderProfile::updateOrCreate(
            ['user_id' => $trainingProvider->id],
            [
                'provider_name' => 'TESDA Southern Leyte Training Center',
                'provider_type' => 'TESDA',
                'description' => 'Skills training and certification provider for Southern Leyte.',
                'municipality' => 'Maasin City',
                'province' => 'Southern Leyte',
                'contact_number' => '09171234570',
                'email' => 'tesda@workditoph.test',
                'verification_status' => 'verified',
                'verified_at' => now()->subMonth(),
            ]
        );
    }
}
