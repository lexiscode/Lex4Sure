<?php

namespace App\Http\Requests\Auth;

use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules;
use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;


/**
 * @property-read \Illuminate\Http\Request $request
 *
 * @method mixed input(string $key = null, $default = null)
 */
class RegisteredUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'username' => ['required', 'string', 'min:2', 'max:50'],
            'first_name' => ['required', 'string', 'min:2', 'max:100'],
            'last_name' => ['required', 'string', 'min:2', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:100', Rule::unique(User::getTableName())->ignore($this->input('id'))],
            'password' => ['required', 'string', 'min:6', 'confirmed', Rules\Password::defaults()],
        ];
    }

    public function messages()
    {
        return [
            'required' => 'The :attribute field field is required.',
            'max' => 'The :attribute field may not be greater than :max characters.',
            'string' => 'The :attribute must be a string.',
            'min' => 'The :attribute must be at least :min.',
            'email' => 'Invalid email format.',
        ];
    }
}
