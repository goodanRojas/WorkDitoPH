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
        Schema::table('employer_subscriptions', function (Blueprint $table) {
            $table->timestamp('cancelled_at')->nullable()->after('ends_at');
            $table->string('payment_provider')->nullable()->after('cancelled_at');
            $table->string('provider_subscription_id')->nullable()->after('payment_provider');
            $table->string('provider_checkout_id')->nullable()->after('provider_subscription_id');
            $table->string('provider_payment_intent_id')->nullable()->after('provider_checkout_id');
            $table->string('provider_payment_id')->nullable()->after('provider_payment_intent_id');
            $table->json('metadata')->nullable()->after('provider_payment_id');

            $table->index('provider_checkout_id');
            $table->index('provider_payment_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('employer_subscriptions', function (Blueprint $table) {
            $table->dropIndex(['provider_checkout_id']);
            $table->dropIndex(['provider_payment_id']);
            $table->dropColumn([
                'cancelled_at',
                'payment_provider',
                'provider_subscription_id',
                'provider_checkout_id',
                'provider_payment_intent_id',
                'provider_payment_id',
                'metadata',
            ]);
        });
    }
};
