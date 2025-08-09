<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use App\Traits\UserToPunterSubscriptionStatus;
use Illuminate\Pagination\LengthAwarePaginator;

class PunterController extends Controller
{
    use UserToPunterSubscriptionStatus;

    public function index(Request $request)
    {
        $sort = $request->get('sort', 'win_rate');

        $puntersQuery = User::where('role', 'punter')
            ->withCount([
                'subscribers' => function ($query) {
                    $query->where('is_active', true);
                },
                'bets'
            ])
            ->with('punterProfile');

        // Apply sorting
        switch ($sort) {
            case 'top_win_bet_rate':
                $startOfMonth = now()->startOfMonth();
                $endOfMonth = now()->endOfMonth();
                $punters = $puntersQuery->whereHas('bets', function ($query) use ($startOfMonth, $endOfMonth) {
                        $query->whereBetween('created_at', [$startOfMonth, $endOfMonth]);
                    })
                    ->with([
                        'bets' => function ($query) use ($startOfMonth, $endOfMonth) {
                            $query->whereBetween('created_at', [$startOfMonth, $endOfMonth]);
                        },
                    ])
                    ->paginate(20)->withQueryString()
                    ->map(function ($user) {
                        $totalBets = $user->bets->count();
                        $wonBets = $user->bets->where('result', 'win')->count();
                        $winRate = $totalBets > 0 ? round(($wonBets / $totalBets) * 100, 2) : 0;

                        // Score formula: encourage punters with more bets (min. 60 for full score)
                        $score = $totalBets >= 60 ? $winRate : $winRate * ($totalBets / 14);

                        $user->score = round($score, 2);
                        return $user;
                    })
                    ->sortByDesc('score')
                    ->values();
                break;

            case 'raw_win_rate':
                $punters = $puntersQuery->paginate(20)->withQueryString()
                ->filter(function ($punter) {
                    return $punter->bets->where('result', 'win')->count() > 0;
                })
                ->sortByDesc(function ($punter) {
                    return $punter->calculateWinRate();
                })
                ->values();
                break;

            case 'most_bets_weekly':
                $puntersQuery = $puntersQuery->withCount([
                    'bets as bets_count' => fn($q) => $q->where('created_at', '>=', now()->subDays(7))
                ]);
                $punters = $puntersQuery->orderByDesc('bets_count')->paginate(20)->withQueryString();
                break;

            case 'most_bets_monthly':
                $puntersQuery = $puntersQuery->withCount([
                    'bets as bets_count' => fn($q) => $q->where('created_at', '>=', now()->subMonth())
                ]);
                $punters = $puntersQuery->orderByDesc('bets_count')->paginate(20)->withQueryString();
                break;

            case 'most_subscribers':
                $punters = $puntersQuery->orderByDesc('subscribers_count')->paginate(20)->withQueryString();
                break;

            case 'new_punters':
                $punters = $puntersQuery->orderByDesc('created_at')->paginate(20)->withQueryString();
                break;

            case 'weekly_longest_streak':
                $startOfWeek = now()->startOfWeek();
                $endOfWeek = now()->endOfWeek();

                $punters = $puntersQuery
                    ->whereHas('bets', function ($query) use ($startOfWeek, $endOfWeek) {
                        $query->whereBetween('created_at', [$startOfWeek, $endOfWeek]);
                    })
                    ->with([
                        'bets' => function ($query) use ($startOfWeek, $endOfWeek) {
                            $query->whereBetween('created_at', [$startOfWeek, $endOfWeek]);
                        },
                    ])
                    ->get()
                    ->filter(function ($user) {
                        $bets = $user->bets;
                        $total = $bets->count();
                        $wins = $bets->where('result', 'win')->count();
                        return $total > 0 && $total === $wins; // 100% win rate
                    })
                    ->sortByDesc(function ($user) {
                        return $user->bets->count(); // order by number of bets
                    })
                    ->values();
                break;

            default:
                $punters = $puntersQuery->paginate(20)->withQueryString()
                    ->filter(function ($punter) {
                        return $punter->bets->where('result', 'win')->count() > 0;
                    })
                    ->sortByDesc(function ($punter) {
                        return $punter->calculateWinRate();
                    })
                    ->values();
                break;
        }

        // doesn't return pagination collection, works for win rates
        if ($punters instanceof Collection) {
            $punters = $punters->map(function ($punter) {
                return [
                    'id' => $punter->id,
                    'first_name' => $punter->first_name,
                    'last_name' => $punter->last_name,
                    'username' => $punter->username,
                    'bio' => $punter->punterProfile->bio ?? null,
                    'subscriber_count' => $punter->subscribers_count ?? 0,
                    'bets_count' => $punter->bets_count ?? 0,
                    'avg_win_rate' => $punter->calculateWinRate(),
                    'avatar_url' => $punter->punterProfile->avatar_url
                        ? asset('storage/' . $punter->punterProfile->avatar_url)
                        : asset('images/default-avatar.png'),
                ];
            });

            return Inertia::render('Punters/PunterDirectory', [
                'punters' => [
                    'data' => $punters,
                    'filter' => $request->query('sort', 'default'),
                ],
            ]);
        }

        // handles for the most bets, most subscribers, new punters, as it returns pagination collection
        if ($punters instanceof LengthAwarePaginator) {
            $transformedData = $punters->getCollection()->map(function ($punter) {
                return [
                    'id' => $punter->id,
                    'first_name' => $punter->first_name,
                    'last_name' => $punter->last_name,
                    'username' => $punter->username,
                    'bio' => $punter->punterProfile->bio ?? null,
                    'subscriber_count' => $punter->subscribers_count ?? 0,
                    'bets_count' => $punter->bets_count ?? 0,
                    'avg_win_rate' => $punter->calculateWinRate(),
                    'avatar_url' => $punter->punterProfile->avatar_url
                        ? asset('storage/' . $punter->punterProfile->avatar_url)
                        : asset('images/default-avatar.png'),
                ];
            });

            // Replace the collection inside the paginator with the transformed one
            $punters->setCollection($transformedData);

            return Inertia::render('Punters/PunterDirectory', [
                'punters' => $punters->toArray() + [
                    'filter' => $request->query('sort', 'default'),
                ],
            ]);
        }

    }

    public function search(Request $request)
    {
        $query = $request->input('q');

        $punters = User::where('role', 'punter')
            ->withCount([
                'subscribers' => function ($q) {
                    $q->where('is_active', true);
                },
                'bets',
            ])
            ->with('punterProfile', 'bets')
            ->when($query, function ($q) use ($query) {
                $q->where(function ($sub) use ($query) {
                    $sub->where('username', 'like', "%{$query}%")
                        ->orWhere('first_name', 'like', "%{$query}%")
                        ->orWhere('last_name', 'like', "%{$query}%");
                });
            })
            ->paginate(20)
            ->withQueryString();

        // Transform the paginated result
        $transformed = $punters->getCollection()->map(function ($punter) {
            return [
                'id' => $punter->id,
                'first_name' => $punter->first_name,
                'last_name' => $punter->last_name,
                'username' => $punter->username,
                'bio' => $punter->punterProfile->bio ?? null,
                'subscriber_count' => $punter->subscribers_count ?? 0,
                'bets_count' => $punter->bets_count ?? 0,
                'avg_win_rate' => $punter->calculateWinRate(),
                'avatar_url' => $punter->punterProfile->avatar_url
                    ? asset('storage/' . $punter->punterProfile->avatar_url)
                    : asset('images/default-avatar.png'),
            ];
        });

        // Replace original collection with transformed one
        $punters->setCollection($transformed);

        return Inertia::render('Punters/PunterDirectory', [
            'punters' => $punters->toArray() + [
                'query' => $query,
            ],
        ]);
    }

    public function show(string $username)
    {
        $punter = User::where('username', $username)
            ->where('role', 'punter')
            ->withCount(['subscribers' => function ($query) {
                $query->where('is_active', true);
            }])
            ->firstOrFail();

        $weeklyBets = $punter->bets->where('created_at', '>=', now()->subDays(7));
        $monthlyBets = $punter->bets->where('created_at', '>=', now()->subMonth());
        $weeklyRevenue = $weeklyBets->sum('gross_profit') - $weeklyBets->sum('profit');
        $monthlyRevenue = $monthlyBets->sum('gross_profit') - $monthlyBets->sum('profit');

        $bets = $punter->bets()
            ->latest()
            ->with('betStakes')
            ->take(12)
            ->get()
            ->map(function ($bet) {
                $stakes = $bet->betStakes;
                $totalStake = $stakes->sum('stake');

                return [
                    'id' => $bet->id,
                    'home_team' => $bet->home_team,
                    'away_team' => $bet->away_team,
                    'league_title' => $bet->league_title,
                    'date_time' => $bet->date_time,
                    'result' => $bet->result,
                    'total_stake' => $totalStake,
                    'gross_profit' => $bet->gross_profit,
                    'bet_stakes' => $stakes->map(function ($stake) {
                        return [
                            'id' => $stake->id,
                            'bet_type' => $stake->bet_type,
                            'stake' => $stake->stake,
                            'odd' => $stake->odd,
                        ];
                    }),
                ];
            });

        $subscriptionData = $this->getSubscriptionStatusAndExpiry(Auth::user(), $punter->id);

        // Computing win rates history b/w last 30 days
        $winRateHistory = collect([]);
        $startDate = now()->subDays(30);
        $endDate = now();
        for ($date = $startDate; $date->lte($endDate); $date->addDay()) {
            $dailyBets = $punter->bets()->whereDate('created_at', $date->toDateString());
            $total = $dailyBets->count();
            $wins = $dailyBets->where('result', 'win')->count();

            $rate = $total > 0 ? round(($wins / $total) * 100, 2) : 0;

            $winRateHistory->push([
                'date' => $date->format('Y-m-d'),
                'value' => $rate,
            ]);
        }

        // Computing subscription history b/w last 30 days
        $subscriptionTrends = collect([]);
        $startDate = now()->subDays(30);
        $endDate = now();
        for ($date = $startDate; $date->lte($endDate); $date->addDay()) {
            $dailySubscriptions = $punter->subscribers()
                ->whereDate('created_at', $date->toDateString())
                ->count();

            $subscriptionTrends->push([
                'date' => $date->format('Y-m-d'),
                'value' => $dailySubscriptions,
            ]);
        }

        return Inertia::render('Punters/PunterProfile', [
            'punter' => [
                'id' => $punter->id,
                'first_name' => $punter->first_name,
                'last_name' => $punter->last_name,
                'username' => $punter->username,
                'bio' => $punter->punterProfile->bio,
                'subscriber_count' => $punter->subscribers_count,
                'avg_win_rate' => $punter->calculateWinRate(),
                'avatar_url' => $punter->punterProfile->avatar_url,
                'created_at' => $punter->created_at->diffForHumans(),
                'bets' => $bets,
            ],
            'subscription_status' => $subscriptionData['status'],
            'subscription_expiry' => $subscriptionData['expiry'],

            'total_bets' => $punter->bets->count(),
            'total_subscribers' => $punter->subscribers->count(),
            'total_weekly_gross_profit' => $weeklyBets->sum('gross_profit'),
            'total_weekly_profit' => $weeklyBets->sum('profit'),
            'total_weekly_revenue' => $weeklyRevenue,
            'total_monthly_gross_profit' => $monthlyBets->sum('gross_profit'),
            'total_monthly_profit' => $monthlyBets->sum('profit'),
            'total_monthly_revenue' => $monthlyRevenue,
            'win_rate_history' => $winRateHistory,
            'subscription_trends' => $subscriptionTrends,
        ]);
    }


}
