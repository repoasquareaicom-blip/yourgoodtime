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
        Schema::create('past_prediction_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('email')->index();
            $table->string('full_name');
            $table->date('date_of_birth');
            $table->time('time_of_birth')->nullable();
            $table->string('place_of_birth');
            $table->string('marriage_status', 30);
            $table->string('status', 30)->default('processing');
            $table->unsignedTinyInteger('progress')->default(0);
            $table->timestamp('requested_at');
            $table->timestamp('ready_at')->nullable();
            $table->json('metadata')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('past_prediction_requests');
    }
};
