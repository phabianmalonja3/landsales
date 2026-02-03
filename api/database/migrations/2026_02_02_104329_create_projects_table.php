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
    Schema::create('projects', function (Blueprint $table) {
    $table->uuid('id')->primary();
    $table->string('project_name');
    $table->json('location_details'); // Region, District, Council
    $table->decimal('first_installment_rate', 5, 2)->default(20.00);
    $table->integer('application_grace_period'); // e.g., 1 day
    $table->integer('payment_period_days')->default(365);
    $table->text('terms_conditions');
    $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
