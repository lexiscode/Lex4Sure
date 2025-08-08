<?php

use App\Models\Bet;
use App\Models\BetStake;
use App\Enums\ExpectedWinEnum;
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
        Schema::create(BetStake::getTableName(), function (Blueprint $table) {
            $table->id();
            $table->foreignId('bet_id')->constrained(Bet::getTableName())->onDelete('cascade');
            $table->string('bet_type');
            $table->decimal('stake', 10, 2);
            $table->decimal('odd', 6, 2);
            $table->enum('expected_win', ExpectedWinEnum::values())->nullable();
            $table->unsignedFloat('stoploss')->nullable();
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
