<?php

use App\Models\User;
use App\Enums\SubscriptionPlanEnum;
use Illuminate\Support\Facades\Schema;
use App\Models\UserToPunterSubscription;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create(UserToPunterSubscription::getTableName(), function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained(User::getTableName())->onDelete('cascade'); // subscriber
            $table->foreignId('punter_id')->constrained(User::getTableName())->onDelete('cascade'); // punter being subscribed to
            $table->enum('plan', SubscriptionPlanEnum::values());
            $table->unsignedBigInteger('amount');
            $table->boolean('is_active')->default(1);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists(UserToPunterSubscription::getTableName());
    }
};
