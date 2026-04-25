<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>TRIPORG Visa Acknowledgement</title>
    <style>
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            color: #333;
            margin: 0;
            padding: 20px;
        }
        /* Outer border to make it look like a certificate/official document */
        .document-container {
            border: 2px solid #1B3822;
            padding: 40px;
            position: relative;
            min-height: 900px;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #1B3822;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .header h1 {
            color: #1B3822;
            font-size: 24px; /* Slightly reduced to fit the longer title */
            margin: 0;
            letter-spacing: 2px;
            text-transform: uppercase;
        }
        .header p {
            margin: 5px 0 0;
            font-size: 14px;
            color: #555;
        }
        .status-badge {
            text-align: center;
            margin-bottom: 30px;
        }
        .status-badge span {
            background-color: #e8f5e9;
            color: #2e7d32;
            border: 1px solid #2e7d32;
            padding: 10px 20px;
            font-size: 16px;
            font-weight: bold;
            border-radius: 5px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        /* Table layout works best in DOMPDF */
        .details-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 40px;
        }
        .details-table th, .details-table td {
            padding: 12px;
            border-bottom: 1px solid #ddd;
            text-align: left;
        }
        .details-table th {
            width: 40%; /* Adjusted slightly for longer labels */
            color: #555;
            font-size: 14px;
            text-transform: uppercase;
        }
        .details-table td {
            font-weight: bold;
            font-size: 16px;
            color: #000;
        }
        .footer-note {
            font-size: 12px;
            color: #777;
            font-style: italic;
            text-align: justify;
            margin-top: 50px;
            border-top: 1px solid #eee;
            padding-top: 20px;
            width: 100%; /* Expanded to fit the new disclaimer cleanly */
        }
        /* Logo positioned precisely in the bottom right */
        .logo-container {
            position: absolute;
            bottom: 40px;
            right: 40px;
            text-align: right;
        }
        .logo-container img {
            max-width: 120px;
            height: auto;
            opacity: 0.9;
        }
        .watermark {
            position: absolute;
            top: 35%;
            left: 10%;
            font-size: 70px;
            color: rgba(27, 56, 34, 0.05);
            transform: rotate(-45deg);
            z-index: -1;
            white-space: nowrap;
        }
    </style>
</head>
<body>

    <div class="document-container">
        <div class="watermark">TRIPORG ACKNOWLEDGED</div>

        <div class="header">
            <h1>VISA APPLICATION ACKNOWLEDGEMENT</h1>
            <p>Service Receipt & Tracking Document</p>
        </div>

        <div class="status-badge">
            <span>Status: VERIFIED & PROCESSING</span>
        </div>

        <table class="details-table">
            <tbody>
                <tr>
                    <th>TRIPORG Ref No:</th>
                    <td>{{ $visaNumber }}</td>
                </tr>
                <tr>
                    <th>Application ID:</th>
                    <td>{{ $entryPermit }}</td>
                </tr>
                <tr>
                    <th>Applicant Name:</th>
                    <td>{{ $visa->user->name ?? 'John Doe' }}</td>
                </tr>
                <tr>
                    <th>Destination Country:</th>
                    <td>{{ $visa->destination }}</td>
                </tr>
                <tr>
                    <th>Date Received:</th>
                    <td>{{ $visa->created_at ? $visa->created_at->format('d M Y') : date('d M Y') }}</td>
                </tr>
                <tr>
                    <th>Est. Processing Time:</th>
                    <td>7-10 Business Days</td>
                </tr>
            </tbody>
        </table>

        <div class="footer-note">
            <p><strong>Important:</strong> This document is an acknowledgement of your visa service request through TRIPORG and serves as a receipt of your application. <strong>This is NOT a valid travel document or government-issued visa.</strong> Your application and documents have been verified by our internal team and are currently being processed. Final visa approval, issuance, and entry permissions are at the sole discretion of the destination country's government and immigration authorities. We will notify you once the official decision is made.</p>
        </div>

        <div class="logo-container">
            @if($logoBase64)
                <img src="{{ $logoBase64 }}" alt="TRIPORG Logo">
            @else
                <h2 style="color: #1B3822; margin:0;">TRIPORG</h2>
            @endif
        </div>
    </div>

</body>
</html>