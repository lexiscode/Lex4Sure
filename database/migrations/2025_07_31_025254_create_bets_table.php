<?php

use App\Enums\BetResultEnum;
use App\Models\Bet;
use App\Models\User;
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
        Schema::create(Bet::getTableName(), function (Blueprint $table) {
            $table->id();
            $table->foreignId('punter_id')->constrained(User::getTableName())->onDelete('cascade');
            $table->string('home_team');
            $table->string('away_team');
            $table->string('league_title')->nullable();
            $table->dateTime('date_time');
            $table->string('gross_profit')->nullable();
            $table->string('profit')->nullable();
            $table->enum('result', BetResultEnum::values())->default('pending');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists(Bet::getTableName());
    }
};
