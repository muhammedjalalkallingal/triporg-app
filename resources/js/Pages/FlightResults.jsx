import { Head, Link, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';

// Custom component to generate unique SVG icons for each airline without needing image files
const AirlineIcon = ({ airlineName }) => {
    // Dictionary of brand colors for the airlines
    const brandColors = {
        'Air Kerala': '#059669',     // Emerald Green
        'Air India': '#DC2626',      // Red
        'IndiGo': '#1D4ED8',         // Blue
        'Vistara': '#7E22CE',        // Purple
        'SpiceJet': '#EA580C',       // Orange
        'Emirates': '#BE123C',       // Crimson/Rose
        'Etihad Airways': '#B45309', // Amber/Gold
        'Air France': '#1E3A8A',     // Navy Blue
        'Lufthansa': '#EAB308',      // Yellow
        'Qatar Airways': '#881337',  // Maroon
        'British Airways': '#1E40AF',// Royal Blue
        'Singapore Airlines': '#D97706', // Rich Gold
        'Cathay Pacific': '#0F766E', // Teal
        'Delta Air Lines': '#991B1B',// Dark Red
        'United Airlines': '#0369A1' // Sky Blue
    };

    const bgColor = brandColors[airlineName] || '#4B5563'; // Fallback to slate gray
    const initial = airlineName ? airlineName.charAt(0).toUpperCase() : 'A';

    return (
        <svg viewBox="0 0 40 40" className="w-full h-full rounded-full shadow-md" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="20" fill={bgColor} />
            <path 
                d="M25 21l-5-5V9.5C20 8.7 19.3 8 18.5 8S17 8.7 17 9.5V16l-5 5v2l5-1.5V26l-2 1.5V29l3.5-1 3.5 1v-1.5L20 26v-4.5l5 1.5v-2z" 
                fill="#ffffff" 
                opacity="0.25" 
                transform="rotate(45 20 20) scale(1.4) translate(-3, -3)" 
            />
            <text x="20" y="27" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="bold" fill="#ffffff" textAnchor="middle">
                {initial}
            </text>
        </svg>
    );
};

export default function FlightResults({ auth, searchParams }) {
    const backgroundImageUrl = '/images/bg.jpg.jpg';
    const [flightResults, setFlightResults] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isBooking, setIsBooking] = useState(false);

    const formatINR = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const calculateArrivalTime = (depHour, depMin, durHour, durMin) => {
        let totalMins = depMin + durMin;
        let extraHours = Math.floor(totalMins / 60);
        let finalMins = totalMins % 60;
        let finalHour = (depHour + durHour + extraHours) % 24;
        return `${String(finalHour).padStart(2, '0')}:${String(finalMins).padStart(2, '0')}`;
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
            'YYZ': 'Toronto', 'APW': 'Apia', 'SFO': 'San Francisco', 'LAX': 'Los Angeles', 'ORD': 'Chicago'
        };
        const cleanString = String(locationString).trim();
        const codeMatch = cleanString.toUpperCase().match(/\b([A-Z]{3})\b/);
        if (codeMatch && airportCityMap[codeMatch[1]]) return airportCityMap[codeMatch[1]];
        return cleanString.split(/[,\(-]/)[0].trim();
    };

    const handleBookFlight = (flight) => {
        setIsBooking(true);
        setTimeout(() => {
            router.get(route('flights.book'), {
                airline: flight.airline,
                departureTime: flight.departureTime,
                arrivalTime: flight.arrivalTime,
                price: flight.price,
                passengers: searchParams.passengers,
                origin: searchParams.origin,
                destination: searchParams.destination
            });
        }, 1500);
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            const { origin, destination, passengers } = searchParams;
            const originStr = String(origin).toUpperCase();
            const destStr = String(destination).toUpperCase();
            
            const isDomestic = originStr.includes('INDIA') && destStr.includes('INDIA');
            const isIndiaGccRoute = (originStr.includes('INDIA') || originStr.includes('CCJ')) && (destStr.match(/DXB|AUH|SHJ|MCT|DOH|BAH|KWI|RUH|JED|DMM|DUBAI|ABU DHABI/));

            const domesticAirlines = ['Air Kerala', 'Air India', 'IndiGo', 'Vistara', 'SpiceJet'];
            const internationalAirlines = ['Emirates', 'Etihad Airways', 'Air France', 'Lufthansa', 'Qatar Airways', 'British Airways'];
            const indiaGccAirlines = ['Emirates', 'Air India', 'Etihad Airways', 'IndiGo']; 

            let availableAirlines = isIndiaGccRoute ? indiaGccAirlines : (isDomestic ? domesticAirlines : internationalAirlines);
            
            const results = [];
            for (let i = 0; i < 5; i++) {
                const airline = availableAirlines[Math.floor(Math.random() * availableAirlines.length)];
                let durationHours = isDomestic ? 2 : 7, durationMins = 30;
                const depHour = Math.floor(Math.random() * 24), depMin = Math.floor(Math.random() * 60);
                const departureTime = `${String(depHour).padStart(2, '0')}:${String(depMin).padStart(2, '0')}`;
                const arrivalTime = calculateArrivalTime(depHour, depMin, durationHours, durationMins);
                const basePrice = isDomestic ? 4500 : 35000;

                results.push({
                    id: i,
                    airline,
                    departureTime,
                    arrivalTime,
                    duration: `${durationHours}h ${durationMins}m`,
                    stops: isDomestic ? 'Non-stop' : '1 Stop',
                    price: basePrice * passengers
                });
            }
            setFlightResults(results.sort((a, b) => a.price - b.price));
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, [searchParams]);

    return (
        <>
            <Head title="Flight Results" />
            <div className="min-h-screen flex bg-cover bg-center bg-fixed text-white" style={{ backgroundImage: `url(${backgroundImageUrl})` }}>
                
                {isBooking && (
                    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
                        <div className="animate-pulse flex flex-col items-center">
                            <img src="/images/logo.png.png" alt="TRIPORG Loading" className="h-24 w-auto mb-6 drop-shadow-2xl animate-bounce" />
                            <h2 className="text-2xl font-bold text-white tracking-widest">PREPARING YOUR BOOKING...</h2>
                        </div>
                    </div>
                )}

                {/* SIDEBAR */}
                <aside className="w-64 hidden md:flex flex-col bg-black/40 backdrop-blur-xl border-r border-white/10 shadow-2xl">
                    <div className="h-24 flex items-center justify-center border-b border-white/10">
                        <img src="/images/logo.png.png" alt="TRIPORG Logo" className="h-12 w-auto object-contain mr-3" />
                        <span className="text-2xl font-bold text-white tracking-widest drop-shadow-lg">TRIPORG</span>
                    </div>

                    <nav className="flex-1 px-4 py-8 space-y-3">
                        <Link href={route('dashboard')} className="flex items-center px-4 py-3 hover:bg-white/10 rounded-xl text-white/80 hover:text-white transition-all">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                            Dashboard
                        </Link>
                        <Link href={route('visa')} className="flex items-center px-4 py-3 hover:bg-white/10 rounded-xl text-white/80 hover:text-white transition-all">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" /></svg>
                            Visa
                        </Link>
                        <Link href={route('flights')} className="flex items-center px-4 py-3 bg-[#1B3822]/60 rounded-xl border border-white/20 text-white shadow-lg transition-all">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>
                            Flights
                        </Link>
                        <Link href={route('fuel.calculator')} className="flex items-center px-4 py-3 hover:bg-white/10 rounded-xl text-white/80 hover:text-white transition-all">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>
                            Fuel Calculator
                        </Link>
                        <Link href={route('vault.index')} className="flex items-center px-4 py-3 hover:bg-white/10 rounded-xl text-white/80 hover:text-white transition-all">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.744c0 3.89 2.335 7.235 5.687 8.712.35.154.711.285 1.082.392l.452.13a1.46 1.46 0 00.558 0l.452-.13c.37-.107.732-.238 1.082-.392 3.352-1.477 5.687-4.822 5.687-8.712 0-1.316-.212-2.583-.6-3.765L12 2.714z" /></svg>
                            Digital Vault
                        </Link>
                    </nav>

                    <div className="p-4 border-t border-white/10">
                        <Link href={route('logout')} method="post" as="button" className="w-full flex items-center justify-center px-4 py-3 bg-red-500/50 hover:bg-red-500/70 border border-white/20 rounded-xl transition-all">Log Out</Link>
                    </div>
                </aside>

                <main className="flex-1 flex flex-col h-screen overflow-y-auto relative">
                    <header className="h-24 flex items-center justify-between px-8 bg-black/20 backdrop-blur-md border-b border-white/10 shrink-0">
                        <Link href={route('flights')} className="flex items-center text-white/70 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-lg border border-white/10">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                            Back to Search
                        </Link>
                        <div className="flex items-center space-x-4 bg-white/10 px-4 py-2 rounded-full border border-white/20">
                            <span className="font-medium text-white">{auth?.user?.name || 'User'}</span>
                            <div className="h-8 w-8 bg-[#1B3822] rounded-full border-2 border-white flex items-center justify-center font-bold">
                                {auth?.user?.name?.charAt(0) || 'U'}
                            </div>
                        </div>
                    </header>

                    <div className="p-8 max-w-5xl mx-auto w-full space-y-8 pb-20">
                        <div className="bg-black/40 backdrop-blur-xl border border-white/20 rounded-[20px] p-6 flex items-center justify-between">
                            <div className="max-w-[70%]">
                                <h2 className="text-xl font-bold text-white truncate">
                                    {formatCityName(searchParams.origin)} to {formatCityName(searchParams.destination)}
                                </h2>
                                <p className="text-white/60 text-sm mt-1">{searchParams.departure_date} • {searchParams.passengers} Passenger(s)</p>
                            </div>
                            <Link href={route('flights')} className="text-sm font-semibold text-[#1B3822] bg-white px-4 py-2 rounded-lg hover:bg-gray-200 transition">Modify Search</Link>
                        </div>

                        <div className="bg-black/60 backdrop-blur-2xl border border-white/20 rounded-[30px] shadow-2xl p-8 min-h-[400px]">
                            <h3 className="text-2xl font-bold text-white mb-6">Available Flights</h3>
                            {isLoading ? (
                                <div className="flex flex-col items-center justify-center h-48 space-y-4">
                                    <div className="animate-spin h-10 w-10 border-4 border-white border-t-transparent rounded-full"></div>
                                    <p className="text-white/60">Searching airlines...</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {flightResults.map((flight) => (
                                        <div key={flight.id} className="flex flex-col md:flex-row items-center justify-between p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                                            <div className="w-full md:w-1/4 flex items-center space-x-4">
                                                <div className="w-12 h-12 shrink-0"><AirlineIcon airlineName={flight.airline} /></div>
                                                <div className="text-left">
                                                    <p className="font-bold text-lg">{flight.airline}</p>
                                                    <p className="text-sm text-white/60">Economy</p>
                                                </div>
                                            </div>
                                            <div className="w-full md:w-2/4 flex items-center justify-center space-x-6 py-4 md:py-0">
                                                <div className="text-center">
                                                    <p className="text-xl font-bold">{flight.departureTime}</p>
                                                    <p className="text-xs text-white/50 uppercase tracking-wider">{formatCityName(searchParams.origin)}</p>
                                                </div>
                                                <div className="flex flex-col items-center w-32">
                                                    <p className="text-xs text-white/70">{flight.duration}</p>
                                                    <div className="w-full h-[1px] bg-white/30 relative">
                                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full"></div>
                                                    </div>
                                                    <p className="text-xs text-green-400">{flight.stops}</p>
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-xl font-bold">{flight.arrivalTime}</p>
                                                    <p className="text-xs text-white/50 uppercase tracking-wider">{formatCityName(searchParams.destination)}</p>
                                                </div>
                                            </div>
                                            <div className="w-full md:w-1/4 flex flex-col items-center md:items-end">
                                                <p className="text-2xl font-bold mb-2">{formatINR(flight.price)}</p>
                                                <button onClick={() => handleBookFlight(flight)} className="px-6 py-2 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors w-full md:w-auto">Book</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}