<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('wallets', function (Blueprint $table) {
            $table->tinyInteger('enabled')->default(1);
            $table->integer('currency_id')->default(0);
            $table->double('limit_per_month')->nullable();
            $table->integer('take_for_balance')->default(1);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('wallets', function (Blueprint $table) {
            $table->dropColumn('enabled');
            $table->dropColumn('currency_id');
            $table->dropColumn('limit_per_month');
            $table->dropColumn('take_for_balance');
        });
    }
};
