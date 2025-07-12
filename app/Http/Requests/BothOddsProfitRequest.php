<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class BothOddsProfitRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'capital' => ['required', 'numeric', 'min:100'],
            'low_odd' => ['required', 'numeric', 'gt:1'],
            'high_odd' => ['required', 'numeric', 'gt:1'],
        ];
    }
}
