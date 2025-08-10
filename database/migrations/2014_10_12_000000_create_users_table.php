<?php

use App\Models\User;
use App\Enums\RoleEnum;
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
        Schema::create(User::getTableName(), static function (Blueprint $table): void {
            $table->id();
            $table->string('username')->unique();
            $table->string('first_name')->nullable();
            $table->string('last_name')->nullable();
            $table->string('email')->unique();
            $table->string('password');
            $table->enum('role', RoleEnum::values())->default('user');
            $table->string('account_holder')->nullable();
            $table->unsignedBigInteger('account_number')->nullable();
            $table->string('bank_name')->nullable();
            $table->string('referral_code', 36)->unique()->change()->nullable();
            $table->unsignedBigInteger('referred_by')->nullable()->index();
            $table->foreign('referred_by')->references('id')->on(User::getTableName())->nullOnDelete();
            $table->timestamp('email_verified_at')->nullable();
            $table->rememberToken();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists(User::getTableName());
    }
};
