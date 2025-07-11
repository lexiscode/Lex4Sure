<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\TwoOddsController;
use App\Http\Controllers\BothOddsProfitController;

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

Route::get('/', function () {
    return Inertia::render('Home');
});

Route::get('/two-odds', [TwoOddsController::class, 'index'])->name('two-odds.index');
Route::post('/two-odds/calculate', [TwoOddsController::class, 'calculate'])->name('two-odds.calculate');
Route::get('/two-odds/calculate', function () { return redirect()->route('two-odds.index');});

Route::get('/both-odds-profit', [BothOddsProfitController::class, 'index'])->name('both-odds-profit.index');
Route::post('/both-odds-profit/calculate', [BothOddsProfitController::class, 'calculate'])->name('both-odds-profit.calculate');
Route::get('/both-odds-profit/calculate', function () { return redirect()->route('both-odds-profit.index');});
