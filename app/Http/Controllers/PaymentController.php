<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Razorpay\Api\Api;
use Illuminate\Support\Facades\Log;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon; 
use Illuminate\Support\Str;

class PaymentController extends Controller
{
    public function createOrder(Request $request)
    {
        $api = new Api(env('RAZORPAY_KEY'), env('RAZORPAY_SECRET'));

        $orderData = [
            'receipt'         => 'receipt_' . time(),
            'amount'          => $request->amount * 100, 
            'currency'        => 'INR',
            'payment_capture' => 1 
        ];

        try {
            $razorpayOrder = $api->order->create($orderData);
            return response()->json([
                'order_id' => $razorpayOrder['id'],
                'amount' => $orderData['amount'],
                'key' => env('RAZORPAY_KEY')
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function verifyPayment(Request $request)
    {
        $api = new Api(env('RAZORPAY_KEY'), env('RAZORPAY_SECRET'));

        try {
            $attributes = [
                'razorpay_order_id' => $request->razorpay_order_id,
                'razorpay_payment_id' => $request->razorpay_payment_id,
                'razorpay_signature' => $request->razorpay_signature
            ];

            // Verify the signature with Razorpay
            $api->utility->verifyPaymentSignature($attributes);
            
            // 1. Get the date from the request and ensure it's a Carbon instance
            // This ensures "2026-05-05" becomes "05 May 2026"
            $formattedDate = Carbon::parse($request->departure_date)->format('d M Y');

            // 2. Put all data in the session for the PDF download
            session()->put('ticket_data', [
                'payment_id'     => $request->razorpay_payment_id,
                'passengers'     => $request->passengers,
                'airline'        => $request->airline,
                'origin'         => $request->origin,
                'destination'    => $request->destination,
                'price'          => $request->price,
                'dep_time'       => $request->departure_time,
                'arr_time'       => $request->arrival_time,
                'dep_date'       => $formattedDate, // <--- The fixed date
                'pnr'            => strtoupper(Str::random(6)),
                'booking_time'   => now()->setTimezone('Asia/Kolkata')->format('D, d M Y, H:i') 
            ]);
            
            return response()->json([
                'status' => 'success', 
                'message' => 'Payment verified successfully!'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'status' => 'failed', 
                'message' => $e->getMessage()
            ], 400);
        }
    }

    public function downloadTicket()
    {
        $data = session('ticket_data');
        
        if (!$data) {
            return redirect('/dashboard')->with('error', 'No ticket data found.');
        }

        // Pass the session data to the 'ticket.blade.php' view
        $pdf = Pdf::loadView('ticket', $data);
        
        return $pdf->download('TRIPORG_Ticket_' . $data['payment_id'] . '.pdf');
    }
}