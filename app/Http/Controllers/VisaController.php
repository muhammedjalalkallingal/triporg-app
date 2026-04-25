<?php

namespace App\Http\Controllers;

use App\Models\Visa;
use Illuminate\Http\Request;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Str; // <-- Added this import

class VisaController extends Controller
{
    // Save the application to the database
    public function store(Request $request)
    {
        $validated = $request->validate([
            'destination' => 'required|string',
            'first_name' => 'required|string',
            'last_name' => 'required|string',
            'passport_number' => 'required|string',
            'nationality' => 'required|string',
            'phone_code' => 'required|string',
            'phone_number' => 'required|string',
            'email' => 'required|email',
        ]);

        // Combine phone code and number
        $validated['phone'] = $request->phone_code . ' ' . $request->phone_number;

        // Save to database attached to the logged-in user
        $request->user()->visas()->create($validated);

        // Redirect to dashboard with a success message
        return redirect()->route('dashboard')->with('success', 'Visa Application Submitted Successfully! It is currently pending review.');
    }

    // Generate and download the PDF
    public function downloadPdf($id)
    {
        $visa = Visa::where('user_id', auth()->id())->findOrFail($id);

        // Ensure they can only download if it's approved
        if ($visa->status !== 'approved') {
            abort(403, 'This visa is not approved yet.');
        }

        // Generate professional-looking numbers (or fetch from DB if you add them later)
        $visaNumber = 'VSA-' . date('Y') . '-' . strtoupper(Str::random(6));
        $entryPermit = 'EP-' . rand(10000000, 99999999);

        // Convert Logo to Base64 for DOMPDF compatibility
        // Note: Make sure the path matches where your logo actually is!
        $logoPath = public_path('images/logo.png.png'); 
        $logoBase64 = '';
        if (file_exists($logoPath)) {
            $logoData = base64_encode(file_get_contents($logoPath));
            $logoBase64 = 'data:image/png;base64,' . $logoData;
        }

        $pdf = Pdf::loadView('pdf.visa_document', [
            'visa' => $visa,
            'visaNumber' => $visaNumber,
            'entryPermit' => $entryPermit,
            'logoBase64' => $logoBase64
        ]);

        return $pdf->download('Triporg_Visa_' . $visa->destination . '.pdf');
    }
}