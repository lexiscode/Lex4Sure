<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StopLossOddsRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'capital' => ['required', 'numeric', 'min:1000'],
            'low_odd' => ['required', 'numeric', 'min:1.01'],
            'high_odd' => ['required', 'numeric', 'min:1.01'],
            'expected_to_win' => ['required', 'in:low,high'],
            'max_stop_loss' => ['required', 'numeric', 'min:0'],
        ];
    }
}
