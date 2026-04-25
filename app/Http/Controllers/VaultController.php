<?php

namespace App\Http\Controllers;

use App\Models\VaultDocument;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class VaultController extends Controller
{
    /**
     * Display the digital vault index page.
     */
    public function index()
    {
        return Inertia::render('DigitalVault', [
            'documents' => auth()->user()->vaultDocuments()->latest()->get()
        ]);
    }

    /**
     * Store a newly created document in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'document_type' => 'required',
            'full_name' => 'required',
            'document_number' => 'required',
            'dob' => 'required|date', // Added validation for Date of Birth
            'file' => 'required|mimes:pdf|max:2048', // 2MB Limit
        ]);

        // Save the file to the 'vault' folder in public storage
        $path = $request->file('file')->store('vault', 'public');

        // Create the document record through the user relationship
        auth()->user()->vaultDocuments()->create([
            'document_type' => $request->document_type,
            'full_name' => $request->full_name,
            'document_number' => $request->document_number,
            'dob' => $request->dob, // Saving the Date of Birth
            'expiry_date' => $request->expiry_date,
            'file_path' => $path,
        ]);

        return redirect()->back()->with('success', 'Document saved to vault successfully.');
    }

    /**
     * Remove the specified document from storage.
     */
    public function destroy($id)
    {
        // Find the document belonging only to the authenticated user
        $document = auth()->user()->vaultDocuments()->findOrFail($id);

        // Delete the physical file from the public disk storage
        if (Storage::disk('public')->exists($document->file_path)) {
            Storage::disk('public')->delete($document->file_path);
        }

        // Delete the database record
        $document->delete();

        return redirect()->back()->with('success', 'Document deleted successfully.');
    }
}