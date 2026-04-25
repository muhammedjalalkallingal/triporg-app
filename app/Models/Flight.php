<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Flight extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'origin', 'destination', 'departure_date', 
        'return_date', 'passengers', 'travel_class', 'status'
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }
}