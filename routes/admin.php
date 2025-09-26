<?php

use App\Http\Controllers\AdminPanel\AdminController;
use App\Http\Controllers\AdminPanel\DashboardController;
use Illuminate\Support\Facades\Route;

Route::group(['prefix' => 'admin', 'as' => 'admin.', 'middleware' => ['web']], function () {

    // Guest Routes (Accessible without login)
    Route::middleware('guest:admin')->group(function () {

        Route::get('login', [AdminController::class, 'index'])->name('login.index');
        Route::post('login', [AdminController::class, 'login'])->name('login');
        Route::get('forgot-password', [AdminController::class, 'create'])->name('forgot-password');
        Route::post('forgot-password', [AdminController::class, 'sendResetLink'])->name('forgot-password.send');
        Route::get('reset-password/{token}', [AdminController::class, 'resetPassword'])->name('reset-password');
        Route::post('reset-password', [AdminController::class, 'handleResetPassword'])->name('reset-password.send');

    });

    // Authenticated Admin Routes (Requires 'admin' middleware)
    Route::middleware('admin')->group(function () {
        Route::get('dashboard', [DashboardController::class, 'dashboard'])->name('dashboard');
        Route::post('logout', [AdminController::class, 'logout'])->name('logout');
    });

});
