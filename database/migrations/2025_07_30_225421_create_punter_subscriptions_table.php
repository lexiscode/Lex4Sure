<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\User;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('punters__subscriptions_pivot', function (Blueprint $table) {
            $table->id();
            $table->foreignId('punter_id')->constrained(User::getTableName())->onDelete('cascade');
            $table->foreignId('subscriber_id')->constrained(User::getTableName())->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('punters__subscriptions_pivot');
    }
};
