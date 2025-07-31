<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserToPunterHasActiveSubscription
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        $latestSubscription = $user->userToPunterSubscriptions()->latest()->first();

        if (!$latestSubscription || !$latestSubscription->is_active) {
            return redirect()->route('punters.index')->withErrors(['errors' => 'Subscription required']);
        }

        $createdAt = $latestSubscription->created_at;
        $expiryDate = match ($latestSubscription->plan) {
            'daily' => $createdAt->copy()->addDay(),
            'weekly' => $createdAt->copy()->addDays(7),
            'monthly' => $createdAt->copy()->addDays(30),
            default => null,
        };

        if (now()->gt($expiryDate)) {
            return redirect()->route('punters.index')->withErrors(['errors' => 'Subscription expired']);
        }

        return $next($request);
    }
}
