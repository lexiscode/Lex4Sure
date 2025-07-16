<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Route;

class HomeController extends Controller
{
    /**
     * Display the registration view.
     */
    public function index(): Response
    {
        $registeredUsersCount = User::count() + 1250;

        $onlineUsersCount = Cache::get('online_users_count', 0);

        return Inertia::render('Home/Home', [
            'status' => session('status'),
            'registeredUsersCount' => $registeredUsersCount,
            'onlineUsersCount' => $onlineUsersCount,
        ]);
    }
}
