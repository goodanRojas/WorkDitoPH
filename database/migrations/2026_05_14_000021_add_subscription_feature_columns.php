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
        Schema::table('subscription_plans', function (Blueprint $table) {
            $table->unsignedInteger('applicant_view_limit')->nullable()->after('featured_job_limit');
            $table->boolean('can_feature_jobs')->default(false)->after('applicant_view_limit')->index();
            $table->boolean('can_view_applicant_contacts')->default(false)->after('can_feature_jobs')->index();
            $table->unsignedInteger('sort_order')->nullable()->after('features');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('subscription_plans', function (Blueprint $table) {
            $table->dropColumn([
                'applicant_view_limit',
                'can_feature_jobs',
                'can_view_applicant_contacts',
                'sort_order',
            ]);
        });
    }
};
