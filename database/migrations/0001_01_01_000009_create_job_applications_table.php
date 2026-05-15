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
        Schema::create('job_applications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('job_post_id')->constrained()->cascadeOnDelete();
            $table->foreignId('applicant_id')->constrained('applicant_profiles')->cascadeOnDelete();
            $table->text('cover_letter')->nullable();
            $table->string('resume_file')->nullable();
            $table->enum('status', ['submitted', 'under_review', 'shortlisted', 'interview', 'hired', 'rejected', 'withdrawn'])
                ->default('submitted')
                ->index();
            $table->timestamp('applied_at')->nullable()->index();
            $table->timestamp('reviewed_at')->nullable();
            $table->text('employer_notes')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->unique(['job_post_id', 'applicant_id']);
            $table->index(['applicant_id', 'status']);
            $table->index(['job_post_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('job_applications');
    }
};
