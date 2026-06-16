<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('air_quality_data', function (Blueprint $table) {
            $table->id();
            $table->foreignId('location_id')->constrained()->onDelete('cascade');
            $table->integer('aqi')->nullable();
            $table->string('category')->nullable(); // Good, Moderate, Unhealthy, etc.
            $table->decimal('pm25', 6, 2)->nullable();
            $table->decimal('pm10', 6, 2)->nullable();
            $table->decimal('co', 6, 2)->nullable();
            $table->decimal('no2', 6, 2)->nullable();
            $table->decimal('so2', 6, 2)->nullable();
            $table->decimal('o3', 6, 2)->nullable();
            $table->timestamp('recorded_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('air_quality_data');
    }
};
