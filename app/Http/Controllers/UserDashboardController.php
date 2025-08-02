<?php

namespace App\Http\Controllers;

use App\Models\Bet;
use Inertia\Inertia;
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
        // Subscriber’s Balance (normal user who subscribes to punters)
        $balance = $user->payments()->sum('amount') - $user->userToPunterSubscriptions()->sum('amount');

        $subscriptionData = $this->getSubscriptionStatusAndExpiry($user);

        // Get all punter IDs the user is subscribed to
        $punterIds = $user->userToPunterSubscriptions()->pluck('punter_id');
        $bets = Bet::with('punter')
            ->whereIn('punter_id', $punterIds)
            ->latest()
            ->take(10)
            ->get()
            ->map(function ($bet) {
                return [
                    'id' => $bet->id,
                    'home_team' => $bet->home_team,
                    'away_team' => $bet->away_team,
                    'league_title' => $bet->league_title,
                    'date_time' => $bet->date_time,
                    'punter_username' => $bet->punter?->username,
                ];
            });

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
            'bets' => $bets,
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
