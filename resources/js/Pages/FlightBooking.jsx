import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import axios from 'axios';

// Dynamically load the Razorpay script
const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
};

const formatCityName = (locationString) => {
    if (!locationString) return '';
    const airportCityMap = {
        'CCJ': 'Kozhikode', 'AUH': 'Abu Dhabi', 'DXB': 'Dubai', 'SHJ': 'Sharjah', 'MCT': 'Muscat',
        'DOH': 'Doha', 'BAH': 'Bahrain', 'KWI': 'Kuwait City', 'RUH': 'Riyadh', 'JED': 'Jeddah',
        'DMM': 'Dammam', 'BLR': 'Bengaluru', 'COK': 'Kochi', 'BOM': 'Mumbai', 'AMD': 'Ahmedabad',
        'DEL': 'New Delhi', 'HYD': 'Hyderabad', 'MAA': 'Chennai', 'CCU': 'Kolkata', 'TRV': 'Thiruvananthapuram',
        'CNN': 'Kannur', 'IXE': 'Mangaluru', 'GOI': 'Goa', 'GOX': 'Goa (Mopa)', 'PNQ': 'Pune',
        'JAI': 'Jaipur', 'LKO': 'Lucknow', 'ATQ': 'Amritsar', 'SXR': 'Srinagar', 'BBI': 'Bhubaneswar',
        'IXC': 'Chandigarh', 'GAU': 'Guwahati', 'LHR': 'London', 'JFK': 'New York', 'CDG': 'Paris',
        'FRA': 'Frankfurt', 'SIN': 'Singapore', 'KUL': 'Kuala Lumpur', 'BKK': 'Bangkok', 'SYD': 'Sydney',
        'YYZ': 'Toronto', 'APW': 'Apia', 'SFO': 'San Francisco', 'LAX': 'Los Angeles', 'ORD': 'Chicago',
        'ANU': 'Antigua', 'ARN': 'Stockholm'
    };

    const cleanString = String(locationString).trim();
    const codeMatch = cleanString.toUpperCase().match(/\b([A-Z]{3})\b/);
    if (codeMatch && airportCityMap[codeMatch[1]]) return airportCityMap[codeMatch[1]];

    if (cleanString.includes(',')) {
        const parts = cleanString.split(',');
        let possibleCity = parts[parts.length - 2].trim();
        if (possibleCity.includes('-')) possibleCity = possibleCity.split('-').pop().trim();
        return possibleCity;
    }
    if (cleanString.includes('(')) return cleanString.split('(')[0].trim();
    if (cleanString.includes('-')) return cleanString.split('-').pop().trim();
    return cleanString;
};

export default function FlightBooking({ auth, bookingDetails }) {
    const backgroundImageUrl = '/images/bg.jpg.jpg';
    const numPassengers = parseInt(bookingDetails.passengers) || 1;
    const [isProcessing, setIsProcessing] = useState(false);

    const [contactDetails, setContactDetails] = useState({ email: '', countryCode: '+91', phone: '' });
    const [passengerData, setPassengerData] = useState(
        Array(numPassengers).fill({ firstName: '', lastName: '', idType: 'Passport', idNumber: '' })
    );

    const handleContactChange = (field, value) => {
        setContactDetails({ ...contactDetails, [field]: value });
    };

    const handleInputChange = (index, field, value) => {
        const newData = [...passengerData];
        newData[index] = { ...newData[index], [field]: value };
        setPassengerData(newData);
    };

    const handleConfirmBooking = async (e) => {
        e.preventDefault();
        setIsProcessing(true);

        const isLoaded = await loadRazorpayScript();
        if (!isLoaded) {
            alert('Razorpay SDK failed to load. Are you online?');
            setIsProcessing(false);
            return;
        }

        try {
            const orderResponse = await axios.post('/payment/create-order', {
                amount: parseInt(bookingDetails.price)
            });

            const { order_id, amount, key } = orderResponse.data;

            const options = {
                key: key, 
                amount: amount, 
                currency: "INR",
                name: "TRIPORG FLIGHTS",
                description: `Flight Booking: ${formatCityName(bookingDetails.origin)} to ${formatCityName(bookingDetails.destination)}`,
                image: "/images/logo.png.png", 
                order_id: order_id, 
                handler: async function (response) {
                    try {
                        // ✅ UPDATED: Passing the departure_date from the booking details
                        const verifyResponse = await axios.post('/payment/verify', {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            passengers: passengerData,
                            airline: bookingDetails.airline,
                            origin: formatCityName(bookingDetails.origin),
                            destination: formatCityName(bookingDetails.destination),
                            price: bookingDetails.price,
                            departure_time: bookingDetails.departureTime,
                            arrival_time: bookingDetails.arrivalTime,
                            departure_date: bookingDetails.departure_date // Chosen from calendar
                        });

                        if(verifyResponse.data.status === 'success') {
                            alert('Payment Successful! Downloading your E-Ticket...');
                            window.location.href = '/payment/download-ticket';
                            setTimeout(() => {
                                router.visit(route('dashboard'));
                            }, 2000);
                        }
                    } catch (error) {
                        alert('Payment verification failed.');
                    }
                },
                prefill: {
                    name: passengerData[0].firstName + ' ' + passengerData[0].lastName,
                    email: contactDetails.email,
                    contact: contactDetails.phone
                },
                theme: {
                    color: "#1B3822"
                }
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.on('payment.failed', function (response){
                alert("Payment Failed: " + response.error.description);
            });
            paymentObject.open();

        } catch (error) {
            console.error(error);
            alert("Error initializing payment. Please check console.");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <>
            <Head title="Complete Booking" />

            <div className="min-h-screen flex bg-cover bg-center bg-fixed text-white" style={{ backgroundImage: `url(${backgroundImageUrl})` }}>
                <main className="flex-1 flex flex-col h-screen overflow-y-auto">
                    
                    <header className="h-24 flex items-center px-8 bg-black/40 backdrop-blur-md border-b border-white/10 shrink-0">
                        <Link href={route('flights')} className="flex items-center text-white/70 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                            Back
                        </Link>
                        <h1 className="ml-6 text-2xl font-bold tracking-widest text-white">TRIPORG SECURE CHECKOUT</h1>
                    </header>

                    <div className="p-8 max-w-4xl mx-auto w-full space-y-8 pb-20">
                        
                        <div className="bg-black/40 backdrop-blur-xl border border-[#1B3822]/50 rounded-[20px] p-6 shadow-2xl">
                            <h2 className="text-xl font-bold text-white mb-4">Flight Summary</h2>
                            <div className="flex justify-between items-center border-b border-white/10 pb-4">
                                <div>
                                    <p className="text-2xl font-bold text-white">{bookingDetails.airline}</p>
                                    <p className="text-white/60 text-lg mt-1">{formatCityName(bookingDetails.origin)} to {formatCityName(bookingDetails.destination)}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-bold text-white">₹{parseInt(bookingDetails.price).toLocaleString('en-IN')}</p>
                                    <p className="text-sm text-white/60">Total for {numPassengers} Passenger(s)</p>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleConfirmBooking} className="space-y-6">
                            {passengerData.map((_, index) => (
                                <div key={index} className="bg-black/60 backdrop-blur-2xl border border-white/20 rounded-[20px] p-8 shadow-2xl">
                                    <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-2">
                                        Passenger {index + 1} Details {index === 0 && <span className="text-sm font-normal text-white ml-2">(Primary Passenger)</span>}
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-white/70 mb-2">First Name</label>
                                            <input type="text" required value={passengerData[index].firstName} onChange={(e) => handleInputChange(index, 'firstName', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#1B3822] focus:border-transparent outline-none" placeholder="First Name" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-white/70 mb-2">Last Name</label>
                                            <input type="text" required value={passengerData[index].lastName} onChange={(e) => handleInputChange(index, 'lastName', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#1B3822] focus:border-transparent outline-none" placeholder="Last Name" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-white/70 mb-2">ID Type</label>
                                            <select value={passengerData[index].idType} onChange={(e) => handleInputChange(index, 'idType', e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#1B3822] focus:border-transparent outline-none appearance-none">
                                                <option value="Passport">Passport</option>
                                                <option value="Aadhaar">Aadhaar Card</option>
                                                <option value="PAN">PAN Card</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-white/70 mb-2">{passengerData[index].idType} Number</label>
                                            <input type="text" required value={passengerData[index].idNumber} onChange={(e) => handleInputChange(index, 'idNumber', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#1B3822] focus:border-transparent outline-none" placeholder={`Enter ${passengerData[index].idType} number`} />
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <div className="bg-black/60 backdrop-blur-2xl border border-white/20 rounded-[20px] p-8 shadow-2xl">
                                <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-2">Contact Details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-white/70 mb-2">Email Address</label>
                                        <input type="email" required value={contactDetails.email} onChange={(e) => handleContactChange('email', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#1B3822] focus:border-transparent outline-none" placeholder="example@gmail.com" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-white/70 mb-2">Phone Number</label>
                                        <div className="flex space-x-2">
                                            <select value={contactDetails.countryCode} onChange={(e) => handleContactChange('countryCode', e.target.value)} className="w-1/3 bg-black/50 border border-white/10 rounded-xl px-2 py-3 text-white focus:ring-2 focus:ring-[#1B3822] focus:border-transparent outline-none appearance-none">
                                                <option value="+91">+91 (IND)</option>
                                                <option value="+971">+971 (UAE)</option>
                                                <option value="+1">+1 (US)</option>
                                                <option value="+44">+44 (UK)</option>
                                            </select>
                                            <input type="tel" required value={contactDetails.phone} onChange={(e) => { const onlyNumbers = e.target.value.replace(/\D/g, ''); handleContactChange('phone', onlyNumbers); }} className="w-2/3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-[#1B3822] focus:border-transparent outline-none" placeholder="1234567890" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-6">
                                <button type="submit" disabled={isProcessing} className={`px-8 py-4 bg-[#1B3822] hover:bg-[#254d2f] border border-white/20 text-white font-bold rounded-xl shadow-lg transition-all text-lg w-full md:w-auto ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                    {isProcessing ? 'Processing...' : `Confirm & Pay ₹${parseInt(bookingDetails.price).toLocaleString('en-IN')}`}
                                </button>
                            </div>
                        </form>
                    </div>
                </main>
            </div>
        </>
    );
}