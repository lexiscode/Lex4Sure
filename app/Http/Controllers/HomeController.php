<?php

namespace App\Http\Controllers;

use App\Models\Bet;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;
use App\Http\Controllers\Controller;
use App\Models\Faq;
use Illuminate\Support\Facades\Cache;
use Carbon\Carbon;


class HomeController extends Controller
{
    /**
     * Display the registration view.
     */
    public function index(): Response
    {
        $registeredUsersCount = User::count() + 1250;
        $onlineUsersCount = Cache::get('online_users_count', 0);

        $faqs =  Faq::all();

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

        // Top punters for the week
        $startOfWeek = Carbon::now()->startOfWeek();
        $endOfWeek = Carbon::now()->endOfWeek();
        $topPunters = User::whereHas('bets', function ($query) use ($startOfWeek, $endOfWeek) {
                $query->whereBetween('created_at', [$startOfWeek, $endOfWeek]);
            })
            ->with(['bets' => function ($query) use ($startOfWeek, $endOfWeek) {
                        $query->whereBetween('created_at', [$startOfWeek, $endOfWeek]);
                    },
                    'punterProfile', 'subscribers' => function ($query) {
                        $query->where('is_active', true);
                    },
            ])
            ->get()
            ->map(function ($user) {
                $totalBets = $user->bets->count();
                $wonBets = $user->bets->where('result', 'win')->count();
                $weeklyWinRate = $totalBets > 0 ? round(($wonBets / $totalBets) * 100, 2) : 0;

                // Define a "score" formula (e.g. give more reward to active punters)
                $score = 0;
                if ($totalBets >= 14) {
                    // Active punter – use normal win rate
                    $score = $weeklyWinRate;
                } else {
                    // Inactive punter – penalize slightly
                    $score = $weeklyWinRate * ($totalBets / 14);
                }

                return [
                    'id' => $user->id,
                    'username' => $user->username,
                    'avatar_url' => $user->punterProfile->avatar_url,
                    'subscribers_count' => $user->subscribers->count(),
                    'weekly_win_rate' =>  $weeklyWinRate,
                    'total_bets' => $totalBets,
                    'score' => round($score, 2),
                ];
            });
            // Ranking + Tie Label Logic goes here
            $rankedPunters = $topPunters->sortByDesc('score')->take(10)->values();

            $currentRank = 1;
            $previousScore = null;
            $rankedWithTieLabel = [];

            foreach ($rankedPunters as $index => $punter) {
                $isTie = false;

                if ($previousScore !== null && $punter['score'] === $previousScore) {
                    $isTie = true;
                } else {
                    $currentRank = $index + 1;
                }
                $rankedWithTieLabel[] = array_merge($punter, [
                    'rank' => $currentRank,
                    'is_tie' => $isTie,
                ]);
                $previousScore = $punter['score'];
            }

        // Longest streak punters (100% win rate, ordered by highest number of bets)
        $startOfWeek = Carbon::now()->startOfWeek();
        $endOfWeek = Carbon::now()->endOfWeek();
        $longestStreakBase = User::whereHas('bets', function ($query) use ($startOfWeek, $endOfWeek) {
                $query->whereBetween('created_at', [$startOfWeek, $endOfWeek]);
            })
            ->with([
                'bets' => function ($query) use ($startOfWeek, $endOfWeek) {
                    $query->whereBetween('created_at', [$startOfWeek, $endOfWeek]);
                },
                'punterProfile',
                'subscribers' => function ($query) {
                    $query->where('is_active', true);
                }
            ])
            ->get()
            ->filter(function ($user) {
                $bets = $user->bets;
                $total = $bets->count();
                $wins = $bets->where('result', 'win')->count();

                return $total > 0 && $total === $wins;
            })
            ->sortByDesc(function ($user) {
                return $user->bets->count();
            })
            ->take(10)
            ->values();

        // Apply rank and is_tie logic
        $longestStreakPunters = [];
        $currentRank = 1;
        $previousBets = null;

        foreach ($longestStreakBase as $index => $user) {
            $totalBets = $user->bets->count();
            $isTie = false;

            if (!is_null($previousBets) && $totalBets === $previousBets) {
                $isTie = true;
            } else {
                $currentRank = $index + 1;
            }

            $longestStreakPunters[] = [
                'id' => $user->id,
                'username' => $user->username,
                'avatar_url' => $user->punterProfile->avatar_url ?? asset('default-avatar.png'),
                'subscribers_count' => $user->subscribers->count(),
                'weekly_win_rate' => 100,
                'total_bets' => $totalBets,
                'rank' => $currentRank,
                'is_tie' => $isTie,
            ];

            $previousBets = $totalBets;
        }

        return Inertia::render('Home/Home', [
            'status' => session('status'),
            'registeredUsersCount' => $registeredUsersCount,
            'onlineUsersCount' => $onlineUsersCount,
            'winningBets' => $winningBets,
            'topPunters' => $rankedWithTieLabel,
            'faqs' => $faqs,
            'longestStreakPunters' => $longestStreakPunters,
        ]);
    }
}
