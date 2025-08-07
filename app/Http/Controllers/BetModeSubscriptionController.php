<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;
use App\Models\UserToPunterSubscription;

final class BetModeSubscriptionController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'plan' => 'required|in:daily,weekly,monthly',
        ]);

        $amounts = ['daily' => 100, 'weekly' => 500, 'monthly' => 2000];

        $user = Auth::user();

        // Ensure the punter has enough balance
        $earnedFromSubscribers = DB::table(UserToPunterSubscription::getTableName())->where('punter_id', $user->id)->sum('amount');
        $topups = $user->payments()->sum('amount');
        $expenses = $user->subscriptions()->sum('amount');
        $balance = $topups + $earnedFromSubscribers - $expenses;

        $requiredAmount = $amounts[$request->plan];

        if ($balance < $requiredAmount) {
            return back()->withErrors(['errors' => 'Insufficient balance for this plan.']);
        }

        $user->subscriptions()->create([
            'plan' => $request->plan,
            'amount' => $requiredAmount,
        ]);

        return redirect()->route('dual-profit-mode.index')->with('status', 'Subscribed successfully!');
    }

}
