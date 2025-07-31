<?php

use App\Models\Bet;
use App\Models\BetStake;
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
        Schema::create(BetStake::getTableName(), function (Blueprint $table) {
            $table->id();
            $table->foreignId('bet_id')->constrained(Bet::getTableName())->onDelete('cascade');
            $table->string('bet_type');
            $table->decimal('stake', 10, 2);
            $table->decimal('odd', 6, 2);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists(BetStake::getTableName());
    }
};
