<?php

namespace App\Http\Controllers\Auth;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\RedirectResponse;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisteredUserRequest;
use Illuminate\Auth\Events\Registered;

class AuthenticatedSessionController extends Controller
{
    /**
     * Handle an incoming authentication request.
     */
    public function login(LoginRequest $request)
    {
        $request->authenticate();
        $request->session()->regenerate();
    }

    public function register(RegisteredUserRequest $request): RedirectResponse
    {
        $validatedData = $request->validated();

        $user = User::create($validatedData);

        if (session()->has('referrer')) {
            $refCode = session('referrer');
            $referrer = User::where('referral_code', $refCode)->first();

            if ($referrer) {
                $user->referred_by = $referrer->id;
                $user->save();
            }
            session()->forget('referrer');
        }
        Auth::login($user);

        return redirect()->route('user-dashboard.index');
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/');
    }
}
