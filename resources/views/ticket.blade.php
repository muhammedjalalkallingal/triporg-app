<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>TRIPORG E-Ticket</title>
    <style>
        body { font-family: 'DejaVu Sans', sans-serif; font-size: 12px; color: #333; margin: 0; padding: 0; }
        .container { padding: 30px; }
        table { width: 100%; border-collapse: collapse; }
        .header-table { margin-bottom: 20px; border-bottom: 3px solid #1B3822; padding-bottom: 10px; }
        .e-ticket-label { font-size: 24px; font-weight: bold; color: #999; }
        .logo-text { font-size: 28px; font-weight: bold; color: #1B3822; text-align: right; }
        .info-bar { background-color: #f4f4f4; margin-bottom: 20px; }
        .info-bar td { padding: 12px; border: 1px solid #ddd; }
        .label { font-size: 10px; color: #777; text-transform: uppercase; margin-bottom: 3px; }
        .value { font-size: 12px; font-weight: bold; }
        .status-confirmed { color: #fff; background: #059669; padding: 2px 6px; border-radius: 3px; }
        .section-title { background: #1B3822; color: white; padding: 8px 15px; font-size: 14px; font-weight: bold; margin-top: 20px; }
        .pnr-text { float: right; color: #FFD700; }
        .flight-box { border: 1px solid #ddd; padding: 20px; margin-bottom: 20px; background: #fff; }
        .time { font-size: 22px; font-weight: bold; color: #000; }
        .airport-code { font-size: 16px; font-weight: bold; color: #1B3822; }
        .barcode { background: #000; height: 30px; width: 100%; margin-top: 5px; }
        .barcode-lines { background: repeating-linear-gradient(90deg, #000, #000 2px, #fff 2px, #fff 4px); width: 100%; height: 100%; }
        .data-table th { background: #f9f9f9; text-align: left; padding: 10px; border-bottom: 2px solid #eee; font-size: 11px; color: #666; }
        .data-table td { padding: 12px 10px; border-bottom: 1px solid #eee; }
        .fare-table { margin-top: 20px; width: 40%; float: right; }
        .fare-table td { padding: 5px; }
        .total-row { font-size: 16px; font-weight: bold; border-top: 1px solid #000; padding-top: 10px; }
        .footer { clear: both; margin-top: 50px; text-align: center; color: #888; font-size: 10px; border-top: 1px dashed #ccc; padding-top: 15px; }
    </style>
</head>
<body>
    <div class="container">
        <table class="header-table">
            <tr>
                <td><span class="e-ticket-label">E-Ticket</span></td>
                <td align="right">
                    <span class="logo-text">TRIPORG</span>
                    <img src="{{ public_path('images/logo.png.png') }}" style="height: 30px; vertical-align: middle; margin-left: 10px;">
                </td>
            </tr>
        </table>

        <table class="info-bar">
            <tr>
                <td><div class="label">Booking ID</div><div class="value">TRP{{ rand(100000, 999999) }}</div></td>
                <td><div class="label">Booking Date</div><div class="value">{{ $booking_time }}</div></td>
                <td><div class="label">Payment ID</div><div class="value">{{ $payment_id }}</div></td>
                <td align="center"><div class="label">Status</div><div class="value"><span class="status-confirmed">CONFIRMED</span></div></td>
            </tr>
        </table>

        <div class="section-title">ONWARD JOURNEY <span class="pnr-text">PNR: {{ $pnr }}</span></div>
        <div class="flight-box">
            <table>
                <tr>
                    <td width="35%">
                        <div class="label">Airline</div>
                        <div class="value" style="font-size: 16px;">{{ strtoupper($airline) }}</div>
                        <div style="color:#777">Economy Class</div>
                    </td>
                    <td width="25%" align="center">
                        <div class="time">{{ $dep_time }}</div>
                        <div class="airport-code">{{ $origin }}</div>
                    </td>
                    <td width="15%" align="center" style="font-size: 24px; color: #ccc;">✈</td>
                    <td width="25%" align="center">
                        <div class="time">{{ $arr_time }}</div>
                        <div class="airport-code">{{ $destination }}</div>
                    </td>
                </tr>
            </table>
        </div>

        <div class="section-title">PASSENGER DETAILS</div>
        <table class="data-table">
            <thead>
                <tr>
                    <th>PASSENGER NAME</th>
                    <th>DOCUMENT ID</th>
                    <th>BAGGAGE</th>
                    <th width="120">BARCODE</th>
                </tr>
            </thead>
            <tbody>
                @foreach($passengers as $p)
                <tr>
                    <td><strong>{{ strtoupper($p['firstName'] . ' ' . $p['lastName']) }}</strong></td>
                    <td>{{ $p['idType'] }}: [Redacted]</td>
                    <td>15KG / 7KG</td>
                    <td><div class="barcode"><div class="barcode-lines"></div></div></td>
                </tr>
                @endforeach
            </tbody>
        </table>

        <table class="fare-table">
            <tr><td>Base Fare</td><td align="right">₹{{ number_format($price - 300) }}</td></tr>
            <tr><td>Taxes & Fees</td><td align="right">₹300</td></tr>
            <tr class="total-row"><td>Total Paid</td><td align="right">₹{{ number_format($price) }}</td></tr>
        </table>

        <div class="footer">
            This is an electronically generated ticket. No signature is required. <br>
            Please present a valid Photo ID at the check-in counter. <br>
            <strong>TRIPORG Travel Solutions Pvt Ltd.</strong>
        </div>
    </div>
</body>
</html>