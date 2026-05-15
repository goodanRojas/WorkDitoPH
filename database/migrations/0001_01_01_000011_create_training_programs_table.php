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
        Schema::create('training_programs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('training_provider_id')
                ->constrained('training_provider_profiles')
                ->cascadeOnDelete();
            $table->string('title')->index();
            $table->text('description')->nullable();
            $table->string('skill_category')->nullable()->index();
            $table->string('duration')->nullable();
            $table->string('location')->nullable()->index();
            $table->string('barangay')->nullable();
            $table->string('municipality')->nullable()->index();
            $table->string('province')->default('Southern Leyte')->index();
            $table->date('start_date')->nullable()->index();
            $table->date('end_date')->nullable()->index();
            $table->unsignedInteger('available_slots')->nullable();
            $table->enum('status', ['upcoming', 'ongoing', 'completed', 'cancelled'])
                ->default('upcoming')
                ->index();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['training_provider_id', 'status']);
            $table->index(['municipality', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('training_programs');
    }
};
