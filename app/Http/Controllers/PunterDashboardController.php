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
