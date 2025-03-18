<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('wallets', function (Blueprint $table) {
            $table->tinyInteger('credit_card')->default(0);
            $table->double('credit_limit')->nullable();
            $table->integer('cut_off_day')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('wallets', function (Blueprint $table) {
            $table->dropColumn("credit_card");
            $table->dropColumn("credit_limit");
            $table->dropColumn("cut_off_day");
        });
    }
};
