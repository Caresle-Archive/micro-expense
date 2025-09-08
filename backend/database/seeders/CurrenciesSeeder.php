<?php

namespace Database\Seeders;

use App\Models\Currency;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CurrenciesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Currency::create([
            "name" => "Mexican Peso",
            "symbol" => "MXN",
            "is_default" => true,
        ]);

        Currency::create([
            "name" => "US Dollar",
            "symbol" => "USD",
            "is_default" => false,
        ]);
    }
}
