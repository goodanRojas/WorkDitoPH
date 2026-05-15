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
        Schema::create('job_search_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('keyword')->nullable()->index();
            $table->string('location')->nullable()->index();
            $table->string('category')->nullable()->index();
            $table->string('employment_type')->nullable()->index();
            $table->string('work_setup')->nullable()->index();
            $table->string('sort')->default('relevance');
            $table->unsignedInteger('result_count')->default(0);
            $table->json('top_job_ids')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('job_search_logs');
    }
};
