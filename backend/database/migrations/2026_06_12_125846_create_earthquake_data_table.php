<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('earthquake_data', function (Blueprint $table) {
            $table->id();
            $table->decimal('magnitude', 4, 1);
            $table->decimal('depth', 7, 2); // in km
            $table->decimal('latitude', 10, 7);
            $table->decimal('longitude', 10, 7);
            $table->string('location');
            $table->string('region')->nullable();
            $table->text('description')->nullable();
            $table->boolean('has_tsunami_potential')->default(false);
            $table->string('source')->default('BMKG');
            $table->string('event_id')->nullable()->unique();
            $table->timestamp('occurred_at');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('earthquake_data');
    }
};
