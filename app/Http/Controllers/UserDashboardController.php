<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class UserDashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        return Inertia::render('UserDashboard/UserDashboard', [
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'account_name' => 'Alex Vincent',
                'account_number' => '044839233',
                'bank_name' => 'Access Bank Plc',
                /*'username' => $user->username, // assuming you store this
                'account_name' => $user->account_name,
                'account_number' => $user->account_number,
                'bank_name' => $user->bank_name,*/
            ],
            'balance' => $user->wallet_balance ?? 0, // if you're storing wallet balance
        ]);
    }

    public function iiindex()
    {
        $user = Auth::user();

        return Inertia::render('UserDashboard/UserDashboard', [
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'account_name' => 'Alex Vincent',
                'account_number' => '044839233',
                'bank_name' => 'Access Bank Plc',
                /*'username' => $user->username, // assuming you store this
                'account_name' => $user->account_name,
                'account_number' => $user->account_number,
                'bank_name' => $user->bank_name,*/
            ],
            'balance' => $user->wallet_balance ?? 0, // if you're storing wallet balance
        ]);
    }
}
