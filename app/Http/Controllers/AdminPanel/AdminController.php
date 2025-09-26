<?php

namespace App\Http\Controllers\AdminPanel;

use App\Http\Controllers\Controller;
use App\Http\Requests\AdminPanel\AdminLoginRequest;
use App\Models\Admin;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class AdminController extends Controller
{
    /**
     * Display the admin login page.
     */
    public function index()
    {
        return Inertia::render('AdminPanel/Login');
    }

    /**
     * Handle admin login request.
     */
    public function login(AdminLoginRequest $request)
    {
        $request->authenticate();
        $request->session()->regenerate();

        return redirect()->intended(route('admin.dashboard'))->with([
            'status' => 'Welcome back! You have successfully logged in to the admin panel.',
            'type' => 'success'
        ]);
    }

    /**
     * Display the forgot password page.
     */
    public function create()
    {
        return Inertia::render('AdminPanel/ForgotPassword');
    }

    /**
     * Send password reset link to admin.
     */
    public function sendResetLink(Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $status = Password::broker('admins')->sendResetLink(
            $request->only('email')
        );

        if ($status === Password::RESET_LINK_SENT) {
            return back()->with([
                'status' => 'Password reset link has been sent to your email address.',
                'type' => 'success'
            ]);
        }

        throw ValidationException::withMessages([
            'email' => __($status),
        ]);
    }

    /**
     * Display the reset password page.
     */
    public function resetPassword(Request $request, string $token)
    {
        return Inertia::render('AdminPanel/ResetPassword', [
            'token' => $token,
            'email' => $request->email,
        ]);
    }

    /**
     * Handle password reset.
     */
    public function handleResetPassword(Request $request)
    {
        $request->validate([
            'token' => 'required',
            'email' => 'required|email',
            'password' => 'required|min:8|confirmed',
        ]);

        $status = Password::broker('admins')->reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function (Admin $admin, string $password) {
                $admin->forceFill([
                    'password' => Hash::make($password),
                ])->setRememberToken(Str::random(60));

                $admin->save();

                event(new PasswordReset($admin));
            }
        );

        if ($status === Password::PASSWORD_RESET) {
            return redirect()->route('admin.login.index')->with([
                'status' => 'Your password has been successfully reset. You can now log in with your new password.',
                'type' => 'success'
            ]);
        }

        throw ValidationException::withMessages([
            'email' => __($status),
        ]);
    }

    /**
     * Logout admin.
     */
    public function logout(Request $request): RedirectResponse
    {
        Auth::guard('admin')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login.index')->with([
            'status' => "You've been successfully logged out from the admin panel.",
            'type' => 'success'
        ]);
    }
}
