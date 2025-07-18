<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

final class SubscriptionController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'plan' => 'required|in:daily,weekly,monthly',
        ]);

        $amounts = ['daily' => 100, 'weekly' => 500, 'monthly' => 2000];

        $user = Auth::user();

        // Ensure user has enough balance
        $balance = $user->payments()->sum('amount') - $user->subscriptions()->sum('amount');
        $requiredAmount = $amounts[$request->plan];

        if ($balance < $requiredAmount) {
            return back()->withErrors(['errors' => 'Insufficient balance for this plan.']);
        }

        $user->subscriptions()->create([
            'plan' => $request->plan,
            'amount' => $requiredAmount,
        ]);

        return redirect()->route('both-odds-profit.index')->with('status', 'Subscribed successfully!');
    }

}
