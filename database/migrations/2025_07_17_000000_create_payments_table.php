<?php

use App\Models\User;
use App\Models\Payment;
use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create(Payment::getTableName(), function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained(User::getTableName())->onDelete('cascade');
            $table->string('payment_id');
            $table->string('product_name')->default('lex4sure odds');
            $table->bigInteger('amount');
            $table->string('currency')->default('NGN');
            $table->string('payment_status');
            $table->string('payment_method');
            $table->string('verification')->default('processing');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists(Payment::getTableName());
    }
};
