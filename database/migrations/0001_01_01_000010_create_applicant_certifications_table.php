<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('applicant_certifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('applicant_id')->constrained('applicant_profiles')->cascadeOnDelete();
            $table->foreignId('training_provider_id')
                ->nullable()
                ->constrained('training_provider_profiles')
                ->nullOnDelete();
            $table->string('certification_name');
            $table->string('issuing_organization')->nullable();
            $table->string('certificate_number')->nullable();
            $table->date('issued_date')->nullable();
            $table->date('expiration_date')->nullable();
            $table->string('certificate_file')->nullable();
            $table->enum('verification_status', ['pending', 'verified', 'rejected'])
                ->default('pending')
                ->index();
            $table->foreignId('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['applicant_id', 'verification_status'], 'app_cert_applicant_status_idx');
            $table->index(['training_provider_id', 'verification_status'], 'app_cert_provider_status_idx');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('applicant_certifications');
    }
};
