<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Symfony\Component\HttpFoundation\Response;

class TrackOnlineUsers
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (Auth::check()) {
            $expiresAt = now()->addMinutes(30); // consider user online for 30 minutes
            Cache::put('user-is-online-' . Auth::id(), true, $expiresAt);

            // Optional: update total online count
            $onlineUsers = collect(Cache::get('online_user_ids', []));
            if (!$onlineUsers->contains(Auth::id())) {
                $onlineUsers->push(Auth::id());
                Cache::put('online_user_ids', $onlineUsers, $expiresAt);
            }

            // Count and cache online users
            Cache::put('online_users_count', $onlineUsers->count(), $expiresAt);
        }

        return $next($request);
    }
}
