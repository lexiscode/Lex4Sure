<?php

use App\Models\SharedBet;
use App\Enums\BetModeEnum;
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
        Schema::create(SharedBet::getTableName(), function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->foreignId('punter_id')->constrained(User::getTableName())->cascadeOnDelete();
            $table->enum('bet_mode', BetModeEnum::values());
            $table->json('settings_json')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists(SharedBet::getTableName());
    }
};
