<?php

namespace App\Http\Middleware;

use App\Support\AuthRedirector;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureProfileIsComplete
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (! $user) {
            return $next($request);
        }

        if (AuthRedirector::hasCompletedProfile($user)) {
            return $next($request);
        }

        $profileRouteName = AuthRedirector::profileRouteName($user);

        if (! $profileRouteName || $request->route()?->getName() === $profileRouteName) {
            return $next($request);
        }

        return redirect()
            ->route($profileRouteName)
            ->with('warning', 'Please complete your profile before accessing the rest of your dashboard.');
    }
}
