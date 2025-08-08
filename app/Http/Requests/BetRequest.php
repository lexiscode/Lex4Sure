<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class BetRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'home_team' => ['required', 'string', 'max:255'],
            'away_team' => ['required', 'string', 'max:255'],
            'league_title' => ['nullable', 'string', 'max:255'],
            'date_time' => ['required', 'date'],

            'bet_stakes' => ['nullable', 'array'],
            'bet_stakes.*.stake' => ['required_with:bet_stakes', 'numeric'],
            'bet_stakes.*.bet_type' => ['required_with:bet_stakes', 'string', 'max:255'],
            'bet_stakes.*.odd' => ['required_with:bet_stakes', 'numeric'],
            'bet_stakes.*.expected_win' => ['required_with:bet_stakes', 'string'],
            'bet_stakes.*.stoploss' => ['required_with:bet_stakes', 'numeric'],
        ];
    }
}
