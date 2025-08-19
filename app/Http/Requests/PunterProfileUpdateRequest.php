<?php

namespace App\Http\Requests;

use App\Models\User;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Auth;
use Illuminate\Foundation\Http\FormRequest;

class PunterProfileUpdateRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $userId = Auth::id();
        return [
            'username' => ['required', 'string', 'max:255', Rule::unique(User::getTableName(), 'username')->ignore($userId)],
            'first_name' => ['required', 'string', 'max:255'],
            'last_name'  => ['required', 'string', 'max:255'],
            'email'      => ['required', 'email', 'max:255', Rule::unique(User::getTableName(), 'email')->ignore($userId)],
            'old_password' => ['nullable', 'string'],
            'password' => ['nullable', 'string', 'min:8', 'regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]+$/'],
            'account_holder' => ['nullable', 'string', 'max:255'],
            'account_number' => ['nullable', 'integer', 'min:10'],
            'bank_name' => ['nullable', 'string', 'max:255'],
        ];
    }
}
