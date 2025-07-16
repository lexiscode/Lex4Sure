<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\SafeModeController;
use App\Http\Controllers\DutchModeController;
use App\Http\Controllers\StopLossModeController;
use App\Http\Controllers\BothOddsProfitController;
use App\Http\Controllers\CashoutDecisionController;
use App\Http\Controllers\Auth\PasswordResetController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\RiskRewardSimulatorController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;


/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/


Route::middleware('guest')->group(function () {

    Route::get('/', [HomeController::class, 'index'])->name('home');

    // Authentication Routes
    Route::post('register', [RegisteredUserController::class, 'store'])->name('register.store');
    Route::post('login', [AuthenticatedSessionController::class, 'store'])->name('login');
    Route::get('login', function () { return redirect()->route('home');});
    Route::get('forgot-password', [PasswordResetLinkController::class, 'create'])->name('password.request');
    Route::post('forgot-password', [PasswordResetLinkController::class, 'store'])->name('forgot-password.store');
    Route::get('reset-password/{token}', [PasswordResetController::class, 'create'])->name('password.reset');
    Route::post('reset-password', [PasswordResetController::class, 'store'])->name('reset-password.store');

});

Route::middleware('auth')->group(function () {

    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');

    Route::get('both-odds-profit', [BothOddsProfitController::class, 'index'])->name('both-odds-profit.index');
    Route::post('both-odds-profit/calculate', [BothOddsProfitController::class, 'calculate'])->name('both-odds-profit.calculate');
    Route::get('both-odds-profit/calculate', function () { return redirect()->route('both-odds-profit.index');});

    Route::get('safe-mode', [SafeModeController::class, 'index'])->name('safe-mode.index');
    Route::post('safe-mode/calculate', [SafeModeController::class, 'calculate'])->name('safe-mode.calculate');
    Route::get('safe-mode/calculate', function () { return redirect()->route('safe-mode.index');});

    Route::get('stop-loss-mode', [StopLossModeController::class, 'index'])->name('stop-loss-mode.index');
    Route::post('stop-loss-mode/calculate', [StopLossModeController::class, 'calculate'])->name('stop-loss-mode.calculate');
    Route::get('stop-loss-mode/calculate', function () { return redirect()->route('stop-loss-mode.index');});

    Route::get('dutch-mode', [DutchModeController::class, 'index'])->name('dutch-mode.index');
    Route::post('dutch-mode/calculate', [DutchModeController::class, 'calculate'])->name('dutch-mode.calculate');
    Route::get('dutch-mode/calculate', function () { return redirect()->route('dutch-mode.index');});

    Route::get('risk-reward-simulator', [RiskRewardSimulatorController::class, 'index'])->name('risk-reward-simulator.index');

    Route::get('/cashout-decision', [CashoutDecisionController::class, 'index'])->name('cashout.index');

});
