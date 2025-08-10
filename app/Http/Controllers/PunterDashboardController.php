<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\UserToPunterSubscription;
use App\Traits\HandlesSubscriptionStatus;
use App\Http\Requests\PunterProfileUpdateRequest;

class PunterDashboardController extends Controller
{
    use HandlesSubscriptionStatus;

    public function index()
    {
        $user = Auth::user();

        $earnedFromSubscribers = DB::table(UserToPunterSubscription::getTableName())->where('punter_id', $user->id)->sum('amount');
        $topups = $user->payments()->sum('amount');
        $expenses = $user->subscriptions()->sum('amount');

        $balance = $topups + $earnedFromSubscribers - $expenses;

        $subscriptionData = $this->getSubscriptionStatusAndExpiry($user);

        $weeklyBets = $user->bets->where('created_at', '>=', now()->subDays(7));
        $monthlyBets = $user->bets->where('created_at', '>=', now()->subMonth());

        $weeklyRevenue = $user->bets()
            ->where('created_at', '>=', now()->subDays(7))
            ->with('betStakes')
            ->get()
            ->sum(function ($bet) {
                return $bet->betStakes->sum(function ($stake) use ($bet) {
                    return match ($bet->result) {
                        'win'      => $stake->stake,
                        'lose'     => -$stake->stake,
                        'recovery' => +($stake->stake - $stake->stoploss),
                        default    => 0, // pending or anything else
                    };
                });
            });

        $monthlyRevenue = $user->bets()
            ->where('created_at', '>=', now()->subMonth())
            ->with('betStakes')
            ->get()
            ->sum(function ($bet) {
                return $bet->betStakes->sum(function ($stake) use ($bet) {
                    return match ($bet->result) {
                        'win'      => $stake->stake,
                        'lose'     => -$stake->stake,
                        'recovery' => +($stake->stake - $stake->stoploss),
                        default    => 0,
                    };
                });
            });

        $bets = $user->bets()->where('created_at', '>=', now()->subDays(7))
            ->latest()
            ->with('betStakes')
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

        // Computing win rates history b/w last 30 days
        $winRateHistory = collect([]);
        $startDate = now()->subDays(30);
        $endDate = now();
        for ($date = $startDate; $date->lte($endDate); $date->addDay()) {
            $dailyBets = $user->bets()->whereDate('created_at', $date->toDateString());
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
            $dailySubscriptions = $user->subscribers()
                ->whereDate('created_at', $date->toDateString())
                ->count();

            $subscriptionTrends->push([
                'date' => $date->format('Y-m-d'),
                'value' => $dailySubscriptions,
            ]);
        }

        return Inertia::render('PunterDashboard/PunterDashboard', [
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
            'total_bets' => $user->bets->count(),
            'total_subscribers' => $user->subscribers->count(),
            'total_weekly_gross_profit' => $weeklyBets->sum('gross_profit'),
            'total_weekly_profit' => $weeklyBets->sum('profit'),
            'total_weekly_revenue' => $weeklyRevenue,
            'total_monthly_gross_profit' => $monthlyBets->sum('gross_profit'),
            'total_monthly_profit' => $monthlyBets->sum('profit'),
            'total_monthly_revenue' => $monthlyRevenue,
            'bets' => $bets,
            'win_rate_history' => $winRateHistory,
            'subscription_trends' => $subscriptionTrends,
        ]);
    }

    public function profileUpdate(PunterProfileUpdateRequest $request)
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
