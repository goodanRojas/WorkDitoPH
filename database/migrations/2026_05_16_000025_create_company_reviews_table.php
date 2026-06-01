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
        Schema::create('company_reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('applicant_id')->constrained('applicant_profiles')->cascadeOnDelete();
            $table->foreignId('employer_id')->constrained('employer_profiles')->cascadeOnDelete();
            $table->foreignId('job_id')->constrained('job_posts')->cascadeOnDelete();
            $table->foreignId('application_id')->constrained('job_applications')->cascadeOnDelete();
            $table->unsignedTinyInteger('rating');
            $table->text('comment')->nullable();
            $table->boolean('is_hidden')->default(false)->index();
            $table->timestamps();
            $table->softDeletes();

            $table->unique('application_id');
            $table->unique(['applicant_id', 'job_id']);
            $table->index(['employer_id', 'is_hidden', 'rating']);
            $table->index(['job_id', 'is_hidden']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('company_reviews');
    }
};
