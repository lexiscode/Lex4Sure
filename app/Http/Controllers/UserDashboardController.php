<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Http\Requests\UserProfileUpdateRequest;

class UserDashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        return Inertia::render('UserDashboard/UserDashboard', [
            'user' => [
                'id' => $user->id,
                'username' => $user->username,
                'email' => $user->email,
                'first_name' => $user->first_name,
                'last_name' => $user->last_name,
                'account_holder' => $user->account_holder ? $user->account_holder : '',
                'account_number' => $user->account_number ? $user->account_number : '',
                'bank_name' => $user->bank_name ? $user->bank_name : '',
            ],
            'balance' => $user->payments()->sum('amount') ?? 0,
            'referral_code' => $user->referral_code ?? '',
            'referral_count' => $user->referrals()->count(),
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

        return redirect()->back()->with('success', 'Profile updated successfully.');
    }
}
