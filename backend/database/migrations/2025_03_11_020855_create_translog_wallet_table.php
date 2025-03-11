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
        Schema::create('translog_wallet', function (Blueprint $table) {
            $table->id();
            $table->string('username', 255);
            $table->string('email', 255);
            $table->string('wallet_name', 255);
            $table->float('amount_original');
            $table->float('amount_transaction');
            $table->float('amount_end');
            $table->string('currency');
            $table->enum('transaction_type', ['add', 'sub']);
            $table->timestamp('stamp');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('translog_wallet');
    }
};
