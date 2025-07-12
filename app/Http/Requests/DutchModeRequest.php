<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class DutchModeRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'capital' => ['required', 'numeric', 'min:100'],
            'odds' => ['required', 'array', 'min:2'],
            'odds.*' => ['required', 'numeric', 'gt:1'],
        ];
    }
}
