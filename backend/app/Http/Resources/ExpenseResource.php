<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ExpenseResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id ?? 0,
            'description' => $this->description,
            'category_id' => $this->category_id,
            'amount' => $this->amount,
            'currency_id' => $this->currency,
            'currency' => (object) $this->currency_data ?? null,
            'notes' => $this->notes,
            'stamp' => $this->stamp,
            'category' => new CategoryResource((object) $this->category) ?? null,
            'wallet_id' => $this->wallet_id,
            'filePath' => $this->file_path,
            'fileUrl' => Storage::url($this->file_path)
        ];
    }
}
