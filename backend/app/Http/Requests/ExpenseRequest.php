<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ExpenseRequest extends FormRequest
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
            'description' => 'required|string|min:1|max:255',
            'category_id' => 'required|integer|exists:categories,id',
            'wallet_id' => 'required|integer|exists:wallets,id',
            'amount' => 'required|numeric|min:0',
            'currency' => 'required|string|min:1|max:3',
            'notes' => 'nullable|string|min:1|max:255',
            'stamp' => 'required|date',
            'file' => 'nullable|string|min:1'
        ];
    }
}
