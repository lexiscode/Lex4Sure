<?php

namespace App\Http\Controllers;

use App\Models\Bet;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Cache;

class HomeController extends Controller
{
    /**
     * Display the registration view.
     */
    public function index(): Response
    {
        $registeredUsersCount = User::count() + 1250;
        $onlineUsersCount = Cache::get('online_users_count', 0);

        // Fetch random winning bets with punter's username
        $winningBets = Bet::where('result', 'win')
            ->with('punter')
            ->inRandomOrder()
            ->take(10)
            ->get()
            ->map(function ($bet) {
                return [
                    'id' => $bet->id,
                    'league_title' => $bet->league_title,
                    'date_time' => $bet->date_time,
                    'home_team' => $bet->home_team,
                    'away_team' => $bet->away_team,
                    'gross_profit' => $bet->gross_profit,
                    'punter' => $bet->punter->username,
                    'punter_avatar' => $bet->punter->punterProfile->avatar_url ?? asset('default-avatar.png'),
                ];
            });
        return Inertia::render('Home/Home', [
            'status' => session('status'),
            'registeredUsersCount' => $registeredUsersCount,
            'onlineUsersCount' => $onlineUsersCount,
            'winningBets' => $winningBets,
        ]);
    }
}
