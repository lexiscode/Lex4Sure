<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

final class UserToPunterSubscriptionController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'plan' => 'required|in:daily,weekly,monthly',
            'punter_id' => 'required|exists:'.User::getTableName().',id',
        ]);

        $amounts = ['daily' => 200, 'weekly' => 1000, 'monthly' => 3500];

        $user = Auth::user();
        $punterId = $request->punter_id;

        // Ensure user has enough balance
        $balance = $user->payments()->sum('amount') - $user->userToPunterSubscriptions()->sum('amount');
        $requiredAmount = $amounts[$request->plan];

        if ($balance < $requiredAmount) {
            return back()->withErrors(['errors' => 'Insufficient balance for this plan.']);
        }

        $user->userToPunterSubscriptions()->create([
            'punter_id' => $punterId,
            'plan' => $request->plan,
            'amount' => $requiredAmount,
        ]);

        return redirect()->back()->with('status', 'Subscribed successfully!');
    }

}
