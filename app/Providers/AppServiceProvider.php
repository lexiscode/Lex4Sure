<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Session;
use Inertia\Inertia;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Inject session errors/status into Inertia page
        Inertia::share([
            'errors' => function () {
                return Session::get('errors') ? Session::get('errors')->getBag('default')->getMessages() : (object)[];
            },
            'flash' => function () {
                return [
                    'status' => Session::get('status'),
                    'message' => Session::get('message'),
                    'type' => Session::get('type', 'success'), // default to success
                    'share_link' => Session::get('share_link'),
                    'expires_at' => Session::get('expires_at'),
                ];
            },
        ]);
    }
}
