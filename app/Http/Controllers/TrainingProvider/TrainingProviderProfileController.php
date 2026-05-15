<?php

namespace App\Http\Controllers\TrainingProvider;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class TrainingProviderProfileController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('TrainingProvider/Profile', [
            'profile' => request()->user()->trainingProviderProfile,
        ]);
    }
}
