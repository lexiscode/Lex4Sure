<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\TwoOddsController;
use App\Http\Controllers\StopLossOddsController;
use App\Http\Controllers\BothOddsProfitController;
use App\Http\Controllers\Auth\PasswordResetController;
use App\Http\Controllers\Auth\RegisteredUserController;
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
    Route::get('forgot-password', [PasswordResetLinkController::class, 'create'])->name('password.request');
    Route::post('forgot-password', [PasswordResetLinkController::class, 'store'])->name('forgot-password.store');
    Route::get('reset-password/{token}', [PasswordResetController::class, 'create'])->name('password.reset');
    Route::post('reset-password', [PasswordResetController::class, 'store'])->name('reset-password.store');

});

Route::middleware('auth')->group(function () {

    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');

    Route::get('two-odds', [TwoOddsController::class, 'index'])->name('two-odds.index');
    Route::post('two-odds/calculate', [TwoOddsController::class, 'calculate'])->name('two-odds.calculate');
    Route::get('two-odds/calculate', function () { return redirect()->route('two-odds.index');});

    Route::get('both-odds-profit', [BothOddsProfitController::class, 'index'])->name('both-odds-profit.index');
    Route::post('both-odds-profit/calculate', [BothOddsProfitController::class, 'calculate'])->name('both-odds-profit.calculate');
    Route::get('both-odds-profit/calculate', function () { return redirect()->route('both-odds-profit.index');});

    Route::get('stop-loss-odds', [StopLossOddsController::class, 'index'])->name('stop-loss-odds.index');
    Route::post('stop-loss-odds/calculate', [StopLossOddsController::class, 'calculate'])->name('stop-loss-odds.calculate');
    Route::get('stop-loss-odds/calculate', function () { return redirect()->route('stop-loss-odds.index');});
});
