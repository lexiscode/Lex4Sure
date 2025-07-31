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
            'date_time' => ['required', 'datetime'],
            'bet_stakes.stake' => ['nullable', 'numeric'],
            'bet_stakes.bet_type' => ['nullable', 'string', 'max:255'],
            'bet_stakes.odd' => ['nullable', 'numeric'],
        ];
    }
}
