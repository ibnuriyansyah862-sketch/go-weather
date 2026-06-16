<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tsunami_alerts', function (Blueprint $table) {
            $table->id();
            $table->string('status'); // WARNING, WATCH, ADVISORY, INFORMATION, ALL_CLEAR
            $table->string('affected_area');
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->decimal('magnitude', 4, 1)->nullable();
            $table->text('description')->nullable();
            $table->string('source')->default('BMKG');
            $table->string('event_id')->nullable()->unique();
            $table->timestamp('alert_time');
            $table->timestamp('expires_at')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tsunami_alerts');
    }
};
