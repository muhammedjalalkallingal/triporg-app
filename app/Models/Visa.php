<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Visa extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'destination', 'first_name', 'last_name', 
        'passport_number', 'nationality', 'phone', 'email', 
        'status', 'admin_message'
    ];

    // A visa belongs to a user
    public function user() {
        return $this->belongsTo(User::class);
    }
}