<?php

namespace App\Http\Controllers;

use App\Models\Bet;
use Inertia\Inertia;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Traits\HandlesSubscriptionStatus;
use App\Http\Requests\UserProfileUpdateRequest;

class UserDashboardController extends Controller
{
    use HandlesSubscriptionStatus;

    public function index()
    {
        $user = Auth::user();

        $balance = $user->payments->sum('amount') - $user->userToPunterSubscriptions->sum('amount');
        $subscriptionData = $this->getSubscriptionStatusAndExpiry($user);

        // Get all punter IDs the user is subscribed to
        $punterIds = $user->userToPunterSubscriptions()->pluck('punter_id');
        // Group bets by punter
        $groupedBets = collect();

        foreach ($punterIds as $punterId) {
            $bets = Bet::with('punter')
                ->where('punter_id', $punterId)
                ->latest()
                ->with('betStakes')
                ->take(5) // Fetch a few bets per punter to give room for interleaving
                ->get()
                ->map(function ($bet) {
                    $stakes = $bet->betStakes;
                    return [
                        'id' => $bet->id,
                        'home_team' => $bet->home_team,
                        'away_team' => $bet->away_team,
                        'league_title' => $bet->league_title,
                        'date_time' => $bet->date_time,
                        'punter_username' => $bet->punter?->username,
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

            $groupedBets->push($bets->values());
        }

        // Round-robin interleaving
        $interleavedBets = collect();
        $maxRounds = $groupedBets->map->count()->max();

        for ($i = 0; $i < $maxRounds; $i++) {
            foreach ($groupedBets as $bets) {
                if (isset($bets[$i])) {
                    $interleavedBets->push($bets[$i]);

                    if ($interleavedBets->count() === 10) {
                        break 2; // Stop when 10 combined bets are collected
                    }
                }
            }
        }

        return Inertia::render('UserDashboard/UserDashboard', [
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'email' => $user->email,
                'first_name' => $user->first_name,
                'last_name' => $user->last_name,
                'account_holder' => $user->account_holder ?? '',
                'account_number' => $user->account_number ?? '',
                'bank_name' => $user->bank_name ?? '',
            ],
            'balance' => $balance ?? 0,
            'referral_code' => $user->referral_code ?? '',
            'referral_count' => $user->referrals()->count(),
            'subscription_status' => $subscriptionData['status'],
            'subscription_expiry' => $subscriptionData['expiry'],
            'bets' => $interleavedBets,
        ]);
    }

    public function profileUpdate(UserProfileUpdateRequest $request)
    {
        $user = Auth::user();
        $validated = $request->validated();

        if ($validated['old_password'] && $validated['password']) {
            if (!Hash::check($validated['old_password'], $user->password)) {
                return back()->withErrors(['old_password' => 'Current password is incorrect.']);
            }
            $user->password = Hash::make($validated['password']);
        }
        unset($validated['old_password'], $validated['password']);

        $user->update($request->validated());

        return redirect()->back()->with('status', 'Profile updated successfully!');
    }
}
