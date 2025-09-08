<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class WalletRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'enabled' => 'required|boolean',
            'currency_id' => 'required|integer|exists:currencies,id',
            'limit_per_month' => 'required|integer|min:0',
            'take_for_balance' => 'required|boolean',
            'credit_card' => 'required|boolean',
            'credit_limit' => 'sometimes|integer|nullable',
            'cut_off_day' => 'sometimes|string|nullable',
        ];
    }
}
