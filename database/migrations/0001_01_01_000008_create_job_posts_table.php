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
        Schema::create('job_posts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('employer_id')
                ->constrained('employer_profiles')
                ->cascadeOnDelete();
            $table->foreignId('job_category_id')
                ->nullable()
                ->constrained('job_categories')
                ->nullOnDelete();
            $table->string('title')->index();
            $table->longText('description');
            $table->longText('qualifications')->nullable();
            $table->longText('responsibilities')->nullable();
            $table->json('required_skills')->nullable();
            $table->enum('employment_type', ['full_time', 'part_time', 'contract', 'internship', 'temporary'])->index();
            $table->enum('work_setup', ['onsite', 'remote', 'hybrid'])->index();
            $table->decimal('salary_min', 12, 2)->nullable();
            $table->decimal('salary_max', 12, 2)->nullable();
            $table->enum('salary_type', ['monthly', 'daily', 'hourly', 'project_based'])->nullable()->index();
            $table->string('location')->index();
            $table->string('barangay')->nullable();
            $table->string('municipality')->nullable()->index();
            $table->string('province')->default('Southern Leyte')->index();
            $table->unsignedInteger('number_of_vacancies')->default(1);
            $table->date('application_deadline')->nullable()->index();
            $table->enum('status', ['draft', 'pending_approval', 'open', 'closed', 'paused', 'archived', 'rejected'])
                ->default('draft')
                ->index();
            $table->boolean('is_featured')->default(false)->index();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['employer_id', 'status']);
            $table->index(['municipality', 'status']);
            $table->index(['job_category_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('job_posts');
    }
};
