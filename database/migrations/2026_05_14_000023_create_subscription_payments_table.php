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
        Schema::create('subscription_payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('employer_id')
                ->constrained('employer_profiles')
                ->cascadeOnDelete();
            $table->foreignId('employer_subscription_id')
                ->nullable()
                ->constrained('employer_subscriptions')
                ->nullOnDelete();
            $table->foreignId('subscription_plan_id')
                ->constrained()
                ->cascadeOnDelete();
            $table->enum('billing_cycle', ['monthly', 'yearly'])->default('monthly')->index();
            $table->decimal('amount', 12, 2);
            $table->string('currency', 3)->default('PHP');
            $table->enum('status', ['pending', 'paid', 'failed', 'cancelled', 'expired'])->default('pending')->index();
            $table->string('provider')->default('paymongo')->index();
            $table->string('provider_checkout_id')->nullable()->index();
            $table->string('provider_payment_intent_id')->nullable()->index();
            $table->string('provider_payment_id')->nullable()->index();
            $table->string('checkout_url')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->json('raw_payload')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('subscription_payments');
    }
};
