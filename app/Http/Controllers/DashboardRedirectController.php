<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;


final class DashboardRedirectController extends Controller
{
    public function redirect(Request $request)
    {
        $user = Auth::user();
        if ($user->role === 'punter') {
            return to_route('punter-dashboard.index');
        }
        return to_route('user-dashboard.index');
    }
}
