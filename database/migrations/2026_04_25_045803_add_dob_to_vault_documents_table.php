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
        Schema::table('vault_documents', function (Blueprint $table) {
            // Adds the dob column as a date type, allowing nulls, positioned after full_name
            $table->date('dob')->nullable()->after('full_name'); 
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('vault_documents', function (Blueprint $table) {
            // Removes the dob column if the migration is rolled back
            $table->dropColumn('dob');
        });
    }
};