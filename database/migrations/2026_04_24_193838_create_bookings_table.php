<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up()
{
    Schema::create('bookings', function (Blueprint $table) {
        $table->id();
        $table->foreignId('user_id')->constrained()->onDelete('cascade');
        $table->string('pnr')->unique();
        $table->string('payment_id');
        $table->string('airline');
        $table->string('origin');
        $table->string('destination');
        $table->string('dep_time');
        $table->string('arr_time');
        $table->date('departure_date');
        $table->decimal('price', 10, 2);
        $table->json('passengers'); // This will store the array of passenger objects
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
