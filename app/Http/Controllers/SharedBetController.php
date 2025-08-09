<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\SharedBet;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use App\Actions\SafeModeService;
use Illuminate\Support\Facades\Auth;
use App\Actions\DualProfitModeService;


class SharedBetController extends Controller
{
    // Punter generates a shared link
    public function store(Request $request)
    {
        $user = Auth::user();
        $request->validate(['bet_mode' => ['required', 'string'], 'settings' => ['required', 'array']]);

        $uuid = (string) Str::uuid();

        $shared = SharedBet::create([
            'uuid' => $uuid,
            'punter_id' => $user->id,
            'bet_mode' => $request->bet_mode,
            'settings_json' => $request->settings,
            'expires_at' => now()->addHours(3),
        ]);

        return redirect()->back()->with([
            'share_link' => route('shared-bets.show', ['uuid' => $shared->uuid]),
            'expires_at' => $shared->expires_at
        ]);

    }

    // Display the shared bet page (Inertia view)
    public function show(string $uuid)
    {
        $user = Auth::user();
        $shared = SharedBet::where('uuid', $uuid)->with('punter')->firstOrFail();

        // check expiry
        if ($shared->expires_at && now()->greaterThan($shared->expires_at)) {
            return Inertia::render('SharedBet/Expired', [
                'message' => 'This share link has expired.'
            ]);
        }

        // check subscription - ensure viewer is subscribed to punter
        $isSubscribed = $user->userToPunterSubscriptions()
            ->where('punter_id', $shared->punter_id)
            ->where('is_active', true)
            ->exists();

        if (! $isSubscribed) {
            return redirect()->route('punters.show', $shared->punter->username)
                ->with('status', 'Subscribe to this punter to view shared bets.');
        }

        return Inertia::render('SharedBet/Show', [
            'sharedBet' => [
                'uuid' => $shared->uuid,
                'bet_mode' => $shared->bet_mode,
                'settings' => $shared->settings_json,
                'punter' => [
                    'id' => $shared->punter->id,
                    'username' => $shared->punter->username,
                ],
                'expires_at' => $shared->expires_at,
            ]
        ]);
    }

    // Calculate: subscriber submits their editable fields (odds, capital)
    public function calculate(Request $request, string $uuid)
    {
        $shared = SharedBet::where('uuid', $uuid)->firstOrFail();

        $punterSettings = $shared->settings_json;
        $lowOdd = $punterSettings['low_odd'];
        $highOdd = $punterSettings['high_odd'];

        $request->validate([
            'low_odd' => [
                'required',
                'numeric',
                function ($attribute, $value, $fail) use ($lowOdd) {
                    if ($value < $lowOdd - 0.3 || $value > $lowOdd + 0.3) {
                        $fail("Odds must be within ±0.3 of the punter's odds");
                    }
                }
            ],
            'high_odd' => [
                'required',
                'numeric',
                function ($attribute, $value, $fail) use ($highOdd) {
                    if ($value < $highOdd - 0.3 || $value > $highOdd + 0.3) {
                        $fail("Odds must be within ±0.3 of the punter's odds");
                    }
                }
            ],
        ]);

        $payload = $request->all();

        // dispatch to correct controller based on bet_mode
        switch ($shared->bet_mode) {
            case 'dual_profit_mode':
                $result = app()->make(DualProfitModeService::class)->calculate($shared->settings_json, $payload);
                break;

            case 'strict_dutch_mode':
                $result = app()->make(DutchModeController::class)->calculate($shared->settings_json, $payload);
                break;

            case 'flexible_dutch_mode':
                $result = app()->make(FlexibleDutchModeController::class)->calculate($shared->settings_json, $payload);
                break;

            case 'safe_mode':
                $result = app()->make(SafeModeService::class)->calculate($shared->settings_json, $payload);
                break;

            case 'stoploss_mode':
                $result = app()->make(StopLossModeController::class)->calculate($shared->settings_json, $payload);
                break;

            default:
                return back()->withErrors(['error' => 'Unsupported bet mode']);
        }

        return Inertia::render('SharedBet/Show', [
            'sharedBet' => [
                'uuid' => $shared->uuid,
                'bet_mode' => $shared->bet_mode,
                'settings' => $shared->settings_json,
                'punter' => [
                    'id' => $shared->punter->id,
                    'username' => $shared->punter->username,
                ],
                'expires_at' => $shared->expires_at,
            ],
            'result' => $result
        ]);
    }
}
