<?php

namespace App\Http\Middleware;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();
        $profile = null;
        $recentNotifications = [];
        $unreadNotificationsCount = 0;

        if ($user) {
            $user->loadMissing([
                'applicantProfile',
                'employerProfile',
                'adminProfile',
                'trainingProviderProfile',
            ]);

            $profile = match ($user->role) {
                User::ROLE_APPLICANT => $user->applicantProfile ? [
                    'id' => $user->applicantProfile->id,
                    'display_name' => trim($user->applicantProfile->first_name.' '.$user->applicantProfile->last_name),
                    'municipality' => $user->applicantProfile->municipality,
                    'availability_status' => $user->applicantProfile->availability_status,
                    'completion_percentage' => $user->applicantProfile->profileCompletionPercentage(),
                ] : null,
                User::ROLE_EMPLOYER => $user->employerProfile ? [
                    'id' => $user->employerProfile->id,
                    'display_name' => $user->employerProfile->company_name,
                    'municipality' => $user->employerProfile->municipality,
                    'verification_status' => $user->employerProfile->verification_status,
                ] : null,
                User::ROLE_TRAINING_PROVIDER => $user->trainingProviderProfile ? [
                    'id' => $user->trainingProviderProfile->id,
                    'display_name' => $user->trainingProviderProfile->provider_name,
                    'municipality' => $user->trainingProviderProfile->municipality,
                    'verification_status' => $user->trainingProviderProfile->verification_status,
                ] : null,
                User::ROLE_ADMIN => $user->adminProfile ? [
                    'id' => $user->adminProfile->id,
                    'display_name' => trim($user->adminProfile->first_name.' '.$user->adminProfile->last_name),
                    'position' => $user->adminProfile->position,
                ] : null,
                default => null,
            };

            if (Schema::hasTable('notifications')) {
                $unreadNotificationsCount = $user->unreadNotifications()->count();
                $recentNotifications = $user->notifications()
                    ->latest()
                    ->limit(5)
                    ->get()
                    ->map(fn ($notification) => [
                        'id' => $notification->id,
                        'title' => $notification->data['title'] ?? 'Notification',
                        'message' => $notification->data['message'] ?? 'You have a new notification.',
                        'type' => $notification->data['type'] ?? 'system',
                        'icon' => $notification->data['icon'] ?? 'bell',
                        'url' => $notification->data['url'] ?? null,
                        'read' => $notification->read_at !== null,
                        'timeAgo' => $notification->created_at?->diffForHumans(),
                        'created_at' => $notification->created_at?->toIso8601String(),
                    ])
                    ->values()
                    ->all();
            }
        }

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role,
                    'avatar' => $user->avatar,
                    'status' => $user->status,
                ] : null,
                'role' => $user?->role,
                'profile' => $profile,
            ],
            'flash' => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
                'warning' => $request->session()->get('warning'),
            ],
            'unreadNotificationsCount' => $unreadNotificationsCount,
            'recentNotifications' => $recentNotifications,
            'currentRouteName' => $request->route()?->getName(),
        ];
    }
}
