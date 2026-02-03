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
        Schema::create('plots', function (Blueprint $table) {
           $table->uuid('id')->primary();
            
            // Link to the Project (e.g., NYANDAKATUNDU)
            $table->foreignUuid('project_id')
                  ->constrained('projects')
                  ->onDelete('cascade');

            $table->string('plot_number'); // e.g., "102/A"
            $table->string('block_name')->nullable(); // e.g., "Block G"
            
            // The actual land use typed as a string (Makazi, Biashara, etc.)
            $table->string('use_type'); 
            
            // Land size in square meters
            $table->decimal('legal_area', 10, 2); 
            
            // Price per sqm (Directly on the plot for simplicity)
            $table->decimal('price_per_sqm', 15, 2); 

$table->geometry('geometry', subtype: 'multipolygon', srid: 4326)->nullable();

            // Status tracking
            $table->enum('status', ['available', 'reserved', 'sold'])->default('available');
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('plots');
    }
};
