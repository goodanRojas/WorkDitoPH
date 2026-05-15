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
        Schema::create('training_provider_profiles', function (Blueprint $table) {
            $table->id();

            $table->foreignId('user_id')
                ->unique()
                ->constrained()
                ->cascadeOnDelete();

            $table->string('provider_name')->index();

            $table->enum('provider_type', [
                'TESDA',
                'LGU',
                'school',
                'private_center',
                'other'
            ])->index();

            $table->text('description')->nullable();
            $table->text('address')->nullable();

            $table->string('barangay')->nullable();
            $table->string('municipality')->nullable()->index();

            $table->string('province')
                ->default('Southern Leyte')
                ->index();

            $table->string('contact_number')->nullable();
            $table->string('email')->nullable();

            $table->enum('verification_status', [
                'pending',
                'verified',
                'rejected'
            ])
                ->default('pending')
                ->index();

            $table->timestamp('verified_at')->nullable();

            $table->timestamps();
            $table->softDeletes();

            $table->index(
                ['municipality', 'verification_status'],
                'tpp_municipality_status_idx'
            );
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('training_provider_profiles');
    }
};