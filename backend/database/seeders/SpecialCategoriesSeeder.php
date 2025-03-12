<?php

namespace Database\Seeders;

use App\Models\SpecialCategory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SpecialCategoriesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        SpecialCategory::create([
            'name' => 'ShoppingList',
            'description' => 'More precise description for your shopping',
            'icon' => 'Food',
            "color" => "amber"
        ]);
    }
}
