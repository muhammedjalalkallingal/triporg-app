<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\VisaController;
use App\Http\Controllers\FlightController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\VaultController;
use App\Models\Booking;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Public Route
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

/*
|--------------------------------------------------------------------------
| Authenticated Routes
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified'])->group(function () {

    /*
    |--------------------------------------------------------------------------
    | Dashboard
    |--------------------------------------------------------------------------
    */
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard', [
            'visas' => auth()->user()->visas()->latest()->get(),
            'flights' => auth()->user()->flights()->latest()->get() ?? [],
            'flightBookings' => Booking::where('user_id', auth()->id())->latest()->get(),
            // ✅ Matches your User.php relationship name
            'vaultDocuments' => auth()->user()->vaultDocuments()->latest()->get() ?? [], 
        ]);
    })->name('dashboard');

    /*
    |--------------------------------------------------------------------------
    | Digital Vault Routes (OCR & Document Storage)
    |--------------------------------------------------------------------------
    */
    Route::get('/digital-vault', [VaultController::class, 'index'])->name('vault.index');
    Route::post('/digital-vault', [VaultController::class, 'store'])->name('vault.store');
    Route::delete('/digital-vault/{id}', [VaultController::class, 'destroy'])->name('vault.destroy');

    /*
    |--------------------------------------------------------------------------
    | Visa Routes
    |--------------------------------------------------------------------------
    */
    Route::get('/visa', function () {
        return Inertia::render('Visa');
    })->name('visa');

    Route::post('/visa', [VisaController::class, 'store'])->name('visa.store');
    Route::get('/visa/{id}/download', [VisaController::class, 'downloadPdf'])->name('visa.download');

    /*
    |--------------------------------------------------------------------------
    | Flight Routes
    |--------------------------------------------------------------------------
    */
    Route::get('/flights', [FlightController::class, 'index'])->name('flights');
    Route::post('/flights', [FlightController::class, 'store'])->name('flights.store');
    Route::get('/flights/search', [FlightController::class, 'search'])->name('flights.search');
    Route::get('/flights/book', function (\Illuminate\Http\Request $request) {
        return Inertia::render('FlightBooking', [
            'bookingDetails' => $request->all()
        ]);
    })->name('flights.book');

    /*
    |--------------------------------------------------------------------------
    | Payment & Ticket Routes
    |--------------------------------------------------------------------------
    */
    Route::post('/payment/create-order', [PaymentController::class, 'createOrder'])->name('payment.create_order');
    Route::post('/payment/verify', [PaymentController::class, 'verifyPayment'])->name('payment.verify');
    Route::get('/payment/download-ticket', [PaymentController::class, 'downloadTicket'])->name('payment.download_ticket');
    Route::get('/payment/download-ticket/{id}', [PaymentController::class, 'downloadTicketById'])->name('payment.download_ticket_id');

    /*
    |--------------------------------------------------------------------------
    | Utility Routes
    |--------------------------------------------------------------------------
    */
    Route::get('/fuel-calculator', function () {
        return Inertia::render('FuelCalculator');
    })->name('fuel.calculator');

});

/*
|--------------------------------------------------------------------------
| Profile Routes
|--------------------------------------------------------------------------
*/
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';