<?php

namespace App\Http\Controllers;

use App\Models\Flight;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FlightController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | Display Flight Booking Page
    |--------------------------------------------------------------------------
    */
    public function index()
    {
        return Inertia::render('Flights');
    }

    /*
    |--------------------------------------------------------------------------
    | Store Flight Booking
    |--------------------------------------------------------------------------
    */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'origin' => 'required|string',
            'destination' => 'required|string',
            'departure_date' => 'required|date|after_or_equal:today',
            'return_date' => 'nullable|date|after_or_equal:departure_date',
            'passengers' => 'required|integer|min:1|max:10',
            'travel_class' => 'required|string|in:Economy,Business,First Class',
        ]);

        // Save booking for logged-in user
        $request->user()->flights()->create($validated);

        return redirect()
            ->route('dashboard')
            ->with('success', 'Flight Booking Request Submitted Successfully!');
    }

    /*
    |--------------------------------------------------------------------------
    | Flight Search (UPDATED)
    |--------------------------------------------------------------------------
    */
    public function search(Request $request)
    {
        // Validate inputs
        $request->validate([
            'origin' => 'required|string',
            'destination' => 'required|string|different:origin',
            'departure_date' => 'required|date',
            'passengers' => 'nullable|integer|min:1|max:10',
        ]);

        // ✅ IMPORTANT CHANGE HERE
        return Inertia::render('FlightResults', [
            'searchParams' => $request->only([
                'origin',
                'destination',
                'departure_date',
                'passengers'
            ])
        ]);
    }
}