<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use App\Traits\UserToPunterSubscriptionStatus;

class PunterController extends Controller
{
    use UserToPunterSubscriptionStatus;

    public function index(): Response
    {
        $punters = User::where('role', 'punter')
            ->select('id', 'name', 'username', 'bio', 'avatar_url')
            ->withCount('subscribers') // assuming a subscribers relationship
            ->get()
            ->map(function ($punter) {
                $punter->subscriber_count = $punter->subscribers_count;
                $punter->avg_win_rate = $punter->calculateWinRate(); // method you can define
                return $punter;
            });

        return Inertia::render('Punters/PunterDirectory', [
            'punters' => $punters,
        ]);
    }

    public function show(string $username)
    {
        $punter = User::where('username', $username)
            ->where('role', 'punter')
            ->firstOrFail();

        $user = Auth::user();
        $subscriptionData = $this->getSubscriptionStatusAndExpiry($user);

        return Inertia::render('Punters/PunterProfile', [
            'punter' => [
                'id' => $punter->id,
                'first_name' => $punter->first_name,
                'last_name' => $punter->last_name,
                'username' => $punter->username,
                'bio' => $punter->punterProfile->bio,
                'avatar_url' => $punter->punterProfile->avatar_url,
                'created_at' => $punter->created_at->diffForHumans(),
                // Add betting stats later if needed
            ],
            'subscription_status' => $subscriptionData['status'],
            'subscription_expiry' => $subscriptionData['expiry'],
        ]);
    }

}
