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
        Schema::create('applicant_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->string('first_name');
            $table->string('middle_name')->nullable();
            $table->string('last_name');
            $table->string('gender')->nullable();
            $table->date('birthdate')->nullable();
            $table->string('contact_number')->nullable();
            $table->text('complete_address')->nullable();
            $table->string('barangay')->nullable();
            $table->string('municipality')->nullable()->index();
            $table->string('province')->default('Southern Leyte')->index();
            $table->string('education_level')->nullable();
            $table->string('school_name')->nullable();
            $table->string('course_or_program')->nullable();
            $table->year('graduation_year')->nullable();
            $table->text('work_experience_summary')->nullable();
            $table->json('skills')->nullable();
            $table->string('preferred_job_title')->nullable()->index();
            $table->string('preferred_location')->nullable()->index();
            $table->decimal('expected_salary', 12, 2)->nullable();
            $table->string('resume_file')->nullable();
            $table->text('profile_summary')->nullable();
            $table->enum('availability_status', ['available', 'employed', 'unavailable'])
                ->default('available')
                ->index();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['user_id', 'availability_status']);
            $table->index(['municipality', 'availability_status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('applicant_profiles');
    }
};
