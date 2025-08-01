<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use App\Traits\UserToPunterSubscriptionStatus;

class PunterController extends Controller
{
    use UserToPunterSubscriptionStatus;

    public function index(): Response
    {
        $punters = User::where('role', 'punter')
            ->withCount(['subscribers' => function ($query) {
                $query->where('is_active', true);
            }])
            ->with('punterProfile')
            ->get(['id', 'first_name', 'last_name', 'username'])
            ->map(function ($punter) {
                return [
                    'id' => $punter->id,
                    'first_name' => $punter->first_name,
                    'last_name' => $punter->last_name,
                    'username' => $punter->username,
                    'bio' => $punter->punterProfile->bio ?? null,
                    'subscriber_count' => $punter->subscribers_count,
                    'avg_win_rate' => $punter->calculateWinRate(),
                    'avatar_url' => $punter->punterProfile->avatar_url
                        ? asset('storage/' . $punter->punterProfile->avatar_url)
                        : asset('images/default-avatar.png'),
                ];
            });

        return Inertia::render('Punters/PunterDirectory', [
            'punters' => $punters,
        ]);
    }

    public function show(string $username)
    {
        $punter = User::where('username', $username)
            ->where('role', 'punter')
            ->withCount(['subscribers' => function ($query) {
                $query->where('is_active', true);
            }])
            ->with(['bets.betStakes'])
            ->firstOrFail();

        $user = Auth::user();
        $subscriptionData = $this->getSubscriptionStatusAndExpiry($user);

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

                // ✅ Include formatted bets and their stakes
                'bets' => $punter->bets->map(function ($bet) {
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
                        'stakes' => $stakes->map(function ($stake) {
                            return [
                                'id' => $stake->id,
                                'bet_type' => $stake->bet_type,
                                'stake' => $stake->stake,
                                'odd' => $stake->odd,
                            ];
                        }),
                    ];
                }),

            ],
            'subscription_status' => $subscriptionData['status'],
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }


}
