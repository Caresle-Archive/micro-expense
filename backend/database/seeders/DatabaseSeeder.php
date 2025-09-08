<?php

namespace Database\Seeders;

use App\Models\Currency;
use App\Models\SpecialCategory;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $total = SpecialCategory::query()->get()->count();

        if ($total <= 0) {
            $this->call(
                SpecialCategoriesSeeder::class,
            );
        }

        $total = User::query()->get()->count();

        if ($total <= 0) {
            $this->call(AdminUserSeeder::class);
        }

        $total = Currency::query()->get()->count();

        if ($total <= 0) {
            $this->call(CurrenciesSeeder::class);
        }
    }
}
