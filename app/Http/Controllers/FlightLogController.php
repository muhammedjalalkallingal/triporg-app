<?php

namespace App\Http\Controllers;

use App\Models\FlightLog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FlightLogController extends Controller
{
    public function index()
    {
        $logs = auth()->user()->flightLogs()->latest()->get();
        
        // Calculate Stats
        $totalKm = $logs->sum('distance_km');
        
        // Unique Airports logic
        $origins = $logs->pluck('origin_code')->toArray();
        $destinations = $logs->pluck('destination_code')->toArray();
        $uniqueAirports = count(array_unique(array_merge($origins, $destinations)));

        return Inertia::render('FlightLog', [
            'logs' => $logs,
            'stats' => [
                'totalKm' => $totalKm,
                'uniqueAirports' => $uniqueAirports,
                'totalFlights' => $logs->count()
            ]
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'origin' => 'required',
            'destination' => 'required',
            'journey_date' => 'required|date',
        ]);

        // 1. Random Flight Number
        $flightNo = strtoupper(substr($request->origin, 0, 1) . substr($request->destination, 0, 1)) . '-' . rand(100, 999);

        // 2. Distance Matrix Logic (Simplified Example)
        $matrix = [
            'CCJ' => ['COK' => 120, 'DXB' => 2670, 'BOM' => 930, 'DEL' => 1850],
            'COK' => ['CCJ' => 120, 'DXB' => 2780, 'BOM' => 1060, 'LHR' => 8200],
            // ... Add your other codes here
        ];

        $distance = $matrix[$request->origin][$request->destination] ?? 500; // Default if not in matrix

        auth()->user()->flightLogs()->create([
            'flight_number' => $flightNo,
            'origin_code' => $request->origin,
            'destination_code' => $request->destination,
            'journey_date' => $request->journey_date,
            'distance_km' => $distance,
        ]);

        return redirect()->back();
    }
}