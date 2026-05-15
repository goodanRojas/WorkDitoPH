<?php

namespace App\Support;

use App\Models\User;

class AuthRedirector
{
    public static function dashboardRouteName(User $user): string
    {
        return match ($user->role) {
            User::ROLE_EMPLOYER => 'employer.dashboard',
            User::ROLE_ADMIN => 'admin.dashboard',
            User::ROLE_TRAINING_PROVIDER => 'training-provider.dashboard',
            default => 'applicant.dashboard',
        };
    }

    public static function profileRouteName(User $user): ?string
    {
        return match ($user->role) {
            User::ROLE_EMPLOYER => 'employer.profile',
            User::ROLE_TRAINING_PROVIDER => 'training-provider.profile',
            User::ROLE_APPLICANT => 'applicant.profile',
            default => null,
        };
    }

    public static function hasCompletedProfile(User $user): bool
    {
        return match ($user->role) {
            User::ROLE_EMPLOYER => $user->relationLoaded('employerProfile')
                ? $user->employerProfile !== null
                : $user->employerProfile()->exists(),
            User::ROLE_TRAINING_PROVIDER => $user->relationLoaded('trainingProviderProfile')
                ? $user->trainingProviderProfile !== null
                : $user->trainingProviderProfile()->exists(),
            User::ROLE_APPLICANT => $user->relationLoaded('applicantProfile')
                ? $user->applicantProfile !== null
                : $user->applicantProfile()->exists(),
            default => true,
        };
    }

    public static function redirectRouteName(User $user): string
    {
        if (! self::hasCompletedProfile($user) && self::profileRouteName($user)) {
            return self::profileRouteName($user);
        }

        return self::dashboardRouteName($user);
    }
}
