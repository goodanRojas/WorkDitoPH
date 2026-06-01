<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Support\AuthRedirector;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\User;
use App\Models\ApplicantProfile;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register', [
            'roles' => [
                User::ROLE_APPLICANT,
                User::ROLE_EMPLOYER,
                User::ROLE_TRAINING_PROVIDER,
            ],
        ]);
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws ValidationException
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:' . User::class,
            'role' => 'required|in:' . implode(',', [
                User::ROLE_APPLICANT,
                User::ROLE_EMPLOYER,
                User::ROLE_TRAINING_PROVIDER,
            ]),
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);
        $fullname = $request->name;
        $user = User::create([
            'name' => $fullname,
            'email' => $request->email,
            'role' => $request->string('role')->toString(),
            'status' => 'active',
            'password' => Hash::make($request->password),
        ]);
        $parts = explode(' ', trim($fullname));
        $firstname = $parts[0];
        $lastname = $parts[sizeof($parts) - 1];
        ApplicantProfile::create([
            'user_id' => $user->id,
            'first_name' => $firstname,
            'last_name' => $lastname,
        ]);



        event(new Registered($user));

        Auth::login($user);

        return redirect()
            ->route(AuthRedirector::redirectRouteName($user))
            ->with('success', 'Account created successfully. Complete your profile to continue.');
    }
}
