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
            $table->string('title')->nullable();
            $table->decimal('stake', 10, 2)->nullable();
            $table->decimal('odd', 5, 2)->nullable();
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
