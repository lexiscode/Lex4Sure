<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BetController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\PunterController;
use App\Http\Controllers\SafeModeController;
use App\Http\Controllers\DutchModeController;
use App\Http\Controllers\SharedBetController;
use App\Http\Controllers\StopLossModeController;
use App\Http\Controllers\UserDashboardController;
use App\Http\Controllers\BothOddsProfitController;
use App\Http\Controllers\CashoutDecisionController;
use App\Http\Controllers\PunterDashboardController;
use App\Http\Controllers\DashboardRedirectController;
use App\Http\Controllers\FlexibleDutchModeController;
use App\Http\Controllers\Auth\PasswordResetController;
use App\Http\Controllers\BetModeSubscriptionController;
use App\Http\Controllers\RiskRewardSimulatorController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\PaymentApi\UserPaystackController;
use App\Http\Controllers\UserToPunterSubscriptionController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\PaymentApi\PunterPaystackController;


Route::middleware('guest')->group(function () {

    Route::get('/', [HomeController::class, 'index'])->name('home');

    // Authentication Routes
    Route::post('login', [AuthenticatedSessionController::class, 'login'])->name('login');
    Route::get('login', function () { return redirect()->route('home');});
    Route::post('register', [AuthenticatedSessionController::class, 'register'])->name('register');
    Route::get('forgot-password', [PasswordResetLinkController::class, 'create'])->name('password.request');
    Route::post('forgot-password', [PasswordResetLinkController::class, 'store'])->name('forgot-password.store');
    Route::get('reset-password/{token}', [PasswordResetController::class, 'create'])->name('password.reset');
    Route::post('reset-password', [PasswordResetController::class, 'store'])->name('reset-password.store');

    Route::get('/guest/punters', [PunterController::class, 'index'])->name('punters.index.guest');
    Route::get('/guest/punters/search', [PunterController::class, 'search'])->name('punters.search.guest');
    Route::get('/guest/punters/{username}', [PunterController::class, 'show'])->name('punters.show.guest');

});

Route::middleware(['auth', 'active.subscription', 'role:punter'])->group(function () {

    Route::get('dual-profit', [BothOddsProfitController::class, 'index'])->name('dual-profit-mode.index');
    Route::post('dual-profit/calculate', [BothOddsProfitController::class, 'calculate'])->name('dual-profit-mode.calculate');
    Route::get('dual-profit/calculate', function () { return redirect()->route('dual-profit-mode.index');});

    Route::get('safe-mode', [SafeModeController::class, 'index'])->name('safe-mode.index');
    Route::post('safe-mode/calculate', [SafeModeController::class, 'calculate'])->name('safe-mode.calculate');
    Route::get('safe-mode/calculate', function () { return redirect()->route('safe-mode.index');});

    Route::get('stop-loss-mode', [StopLossModeController::class, 'index'])->name('stop-loss-mode.index');
    Route::post('stop-loss-mode/calculate', [StopLossModeController::class, 'calculate'])->name('stop-loss-mode.calculate');
    Route::get('stop-loss-mode/calculate', function () { return redirect()->route('stop-loss-mode.index');});

    Route::get('dutch-mode', [DutchModeController::class, 'index'])->name('dutch-mode.index');
    Route::post('dutch-mode/calculate', [DutchModeController::class, 'calculate'])->name('dutch-mode.calculate');
    Route::get('dutch-mode/calculate', function () { return redirect()->route('dutch-mode.index');});

    Route::get('flexible-dutch-mode', [FlexibleDutchModeController::class, 'index'])->name('flexible-dutch-mode.index');
    Route::post('flexible-dutch-mode/calculate', [FlexibleDutchModeController::class, 'calculate'])->name('flexible-dutch-mode.calculate');
    Route::get('flexible-dutch-mode/calculate', function () { return redirect()->route('flexible-dutch-mode.index');});

    Route::get('risk-reward-simulator', [RiskRewardSimulatorController::class, 'index'])->name('risk-reward-simulator.index');

    Route::get('/cashout-decision', [CashoutDecisionController::class, 'index'])->name('cashout.index');

});

Route::middleware(['auth', 'role:punter'])->group(function () {

    Route::get('/punter-dashboard', [PunterDashboardController::class, 'index'])->name('punter-dashboard.index');

    Route::post('/punter/profile/update', [PunterDashboardController::class, 'profileUpdate'])->name('punter-profile.update');
    Route::post('/bet-mode-subscribe', [BetModeSubscriptionController::class, 'store'])->name('bet-mode-subscribe');
    Route::resource('bets', BetController::class);

});

Route::middleware('auth')->group(function () {

    Route::get('/punters', [PunterController::class, 'index'])->name('punters.index');
    Route::get('/punters/search', [PunterController::class, 'search'])->name('punters.search');
    Route::get('/punters/{username}', [PunterController::class, 'show'])->name('punters.show');
    Route::post('/subscribe-to-punter', [UserToPunterSubscriptionController::class, 'store'])->name('subscribe-to-punter');

    Route::post('/shared-bets', [SharedBetController::class, 'store'])->name('shared-bets.store');
    Route::get('/shared-bets/{uuid}', [SharedBetController::class, 'show'])->name('shared-bets.show');
    Route::post('/shared-bets/{uuid}/calculate', [SharedBetController::class, 'calculate'])->name('shared-bets.calculate');
    Route::get('/shared-bets/{uuid}/calculate', function (string $uuid) {return redirect()->route('shared-bets.show', ['uuid' => $uuid]);});

    Route::get('/user-dashboard', [UserDashboardController::class, 'index'])->name('user-dashboard.index');
    Route::get('/dashboard-redirect', [DashboardRedirectController::class, 'redirect'])->name('dashboard.redirect');

    Route::post('/user/profile/update', [UserDashboardController::class, 'profileUpdate'])->name('user-profile.update');
    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');

    // Payment API Gateway for User Subscribers
    Route::get('user/callback', [UserPaystackController::class, 'callback'])->name('user-callback');
    Route::get('user/success', [UserPaystackController::class, 'success'])->name('user-success');
    Route::get('user/cancel', [UserPaystackController::class, 'cancel'])->name('user-cancel');

    // Payment API Gateway for Punters
    Route::get('punter/callback', [PunterPaystackController::class, 'callback'])->name('punter-callback');
    Route::get('punter/success', [PunterPaystackController::class, 'success'])->name('punter-success');
    Route::get('punter/cancel', [PunterPaystackController::class, 'cancel'])->name('punter-cancel');

});

Route::middleware(['auth', 'role:admin'])->group(function () {
    // Admin-only routes
});

Route::middleware(['auth', 'active.userToPuntersubscription'])->group(function () {
    // only subscribed users can access the punter's shared link data page
});

// Page Not Found
Route::fallback(function(){
    return view('404');
});
