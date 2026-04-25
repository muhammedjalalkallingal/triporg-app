<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Booking extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id', 
        'pnr', 
        'payment_id', 
        'airline', 
        'origin', 
        'destination', 
        'dep_time', 
        'arr_time', 
        'departure_date', 
        'price', 
        'passengers'
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'passengers' => 'array', // Crucial for handling the React array as JSON
        'departure_date' => 'date',
    ];

    /**
     * Get the user that owns the booking.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}