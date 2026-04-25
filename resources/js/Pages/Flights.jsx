import { Head, Link, useForm } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Flights({ auth }) {
    const backgroundImageUrl = '/images/bg.jpg.jpg';

    const { data, setData, get, processing, errors } = useForm({
        origin: '',
        destination: '',
        departure_date: '',
        passengers: 1,
    });

    const [today, setToday] = useState('');
    const [searchError, setSearchError] = useState(''); 
    
    useEffect(() => {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        setToday(`${year}-${month}-${day}`);
    }, []);

    const submit = (e) => {
        e.preventDefault();
        setSearchError(''); 
        
        if (data.origin === data.destination) {
            setSearchError('Your Departure and Arrival airports cannot be the same.');
            return;
        }

        const isOriginCCJ = data.origin.includes('CCJ');
        const isDestJFK = data.destination.includes('JFK');
        
        if (isOriginCCJ && isDestJFK) {
            setSearchError('No flights found for the route Kozhikode (CCJ) to New York (JFK). Please try different airports.');
            return;
        }

        get(route('flights.search'));
    };

    const airports = ["ABJ - Abidjan", "ABV - Abuja", "ADD - Addis Ababa", "ADL - Adelaide", "AEP - Buenos Aires", "AGP - Málaga", "AKL - Auckland", "ALA - Almaty", "AMD - Ahmedabad", "AMM - Amman", "AMS - Amsterdam", "ARN - Stockholm", "ASB - Ashgabat", "ASM - Asmara", "ASU - Asunción", "ATH - Athens", "ATL - Atlanta", "AUH - Abu Dhabi", "BAH - Bahrain", "BCN - Barcelona", "BEG - Belgrade", "BER - Berlin", "BEY - Beirut", "BGF - Bangui", "BGI - Barbados", "BGO - Bergen", "BGW - Baghdad", "BKK - Bangkok", "BKO - Bamako", "BLR - Bengaluru", "BNE - Brisbane", "BOG - Bogotá", "BOM - Mumbai", "BOS - Boston", "BRU - Brussels", "BSB - Brasília", "BUD - Budapest", "BWN - Brunei", "BZE - Belize", "BZV - Brazzaville", "CAI - Cairo", "CAN - Guangzhou", "CCJ - Calicut", "CCS - Caracas", "CCU - Kolkata", "CDG - Paris CDG", "CGK - Jakarta", "CGO - Zhengzhou", "CHC - Christchurch", "CJU - Jeju", "CKG - Chongqing", "CLT - Charlotte", "CMB - Colombo", "CMN - Casablanca", "CNN - Kannur", "COK - Cochin", "CPH - Copenhagen", "CPT - Cape Town", "CTU - Chengdu", "CUN - Cancún", "CUZ - Cusco", "CVG - Cincinnati", "DAC - Dhaka", "DAM - Damascus", "DAR - Dar es Salaam", "DCA - Washington", "DEL - New Delhi", "DEN - Denver", "DFW - Dallas", "DKR - Dakar", "DLA - Douala", "DME - Moscow DME", "DMM - Dammam", "DOH - Doha", "DPS - Bali", "DTW - Detroit", "DUB - Dublin", "DUR - Durban", "DXB - Dubai", "DYU - Dushanbe", "EBB - Entebbe", "EBL - Erbil", "EDI - Edinburgh", "ESB - Ankara", "EVN - Yerevan", "EWR - Newark", "EZE - Buenos Aires EZE", "FCO - Rome", "FIH - Kinshasa", "FLL - Fort Lauderdale", "FNA - Freetown", "FRA - Frankfurt", "FRU - Bishkek", "FUK - Fukuoka", "GBE - Gaborone", "GDL - Guadalajara", "GEO - Georgetown", "GIG - Rio de Janeiro", "GMP - Seoul Gimpo", "GND - Grenada", "GOI - Goa Dabolim", "GRU - São Paulo", "GUA - Guatemala City", "GVA - Geneva", "GYD - Baku", "GYE - Guayaquil", "HAN - Hanoi", "HAV - Havana", "HEL - Helsinki", "HGH - Hangzhou", "HKG - Hong Kong", "HKT - Phuket", "HND - Tokyo Haneda", "HNL - Honolulu", "HRE - Harare", "HRG - Hurghada", "HYD - Hyderabad", "IAH - Houston", "ICN - Seoul Incheon", "IKA - Tehran", "INU - Nauru", "IST - Istanbul", "JED - Jeddah", "JFK - New York JFK", "JIB - Djibouti", "JNB - Johannesburg", "JRO - Kilimanjaro", "JUB - Juba", "KBL - Kabul", "KBP - Kyiv", "KEF - Keflavík", "KGL - Kigali", "KHH - Kaohsiung", "KIN - Kingston", "KIX - Osaka", "KMG - Kunming", "KRT - Khartoum", "KTM - Kathmandu", "KUL - Kuala Lumpur", "KWI - Kuwait", "LAD - Luanda", "LAS - Las Vegas", "LAX - Los Angeles", "LBV - Libreville", "LGW - London Gatwick", "LHR - London Heathrow", "LIM - Lima", "LIS - Lisbon", "LOS - Lagos", "LPB - La Paz", "LUN - Lusaka", "LYS - Lyon", "MAA - Chennai", "MAD - Madrid", "MAJ - Marshall Islands", "MAN - Manchester", "MBA - Mombasa", "MBJ - Montego Bay", "MCO - Orlando", "MCT - Muscat", "MDE - Medellín", "MDW - Chicago Midway", "MEL - Melbourne", "MEX - Mexico City", "MGQ - Mogadishu", "MIA - Miami", "MLA - Malta", "MLE - Malé", "MNL - Manila", "MPM - Maputo", "MRU - Mauritius", "MSP - Minneapolis", "MSQ - Minsk", "MUC - Munich", "MVD - Montevideo", "MXP - Milan", "NAN - Fiji", "NAS - Nassau", "NBO - Nairobi", "NCE - Nice", "NDJ - N'Djamena", "NIM - Niamey", "NKC - Nouakchott", "NKG - Nanjing", "NOU - Nouméa", "NQZ - Astana", "NRT - Tokyo Narita", "NSI - Yaoundé", "OAK - Oakland", "OPO - Porto", "ORD - Chicago O'Hare", "ORY - Paris Orly", "OSL - Oslo", "OTP - Bucharest", "OUA - Ouagadougou", "PBM - Suriname", "PDX - Portland", "PEK - Beijing Capital", "PER - Perth", "PHL - Philadelphia", "PHX - Phoenix", "PNI - Pohnpei", "PNH - Phnom Penh", "POM - Port Moresby", "POS - Port of Spain", "PRG - Prague", "PTY - Panama City", "PUJ - Punta Cana", "PVG - Shanghai Pudong", "RAK - Marrakesh", "REP - Siem Reap", "RGN - Yangon", "RIX - Riga", "ROB - Monrovia", "RUH - Riyadh", "RUN - Réunion", "SAL - El Salvador", "SAN - San Diego", "SAW - Istanbul Sabiha", "SCL - Santiago", "SDQ - Santo Domingo", "SEA - Seattle", "SEZ - Seychelles", "SFO - San Francisco", "SGN - Ho Chi Minh City", "SHA - Shanghai Hongqiao", "SHJ - Sharjah", "SID - Cape Verde", "SIN - Singapore", "SJJ - Sarajevo", "SJO - San José", "SKD - Samarkand", "SKP - Skopje", "SLC - Salt Lake City", "SLL - Salalah", "SOF - Sofia", "SPN - Saipan", "SSH - Sharm El Sheikh", "SSG - Malabo", "STN - London Stansted", "SUV - Suva", "SVO - Moscow Sheremetyevo", "SYD - Sydney", "SZX - Shenzhen", "TAS - Tashkent", "TBS - Tbilisi", "TBU - Tonga", "TGD - Podgorica", "THR - Tehran Mehrabad", "TIA - Tirana", "TLL - Tallinn", "TLV - Tel Aviv", "TMS - São Tomé", "TNR - Antananarivo", "TPA - Tampa", "TPE - Taipei", "TRV - Thiruvananthapuram", "TRW - Kiribati", "UIO - Quito", "VCE - Venice", "VFA - Victoria Falls", "VIE - Vienna", "VLI - Port Vila", "VNO - Vilnius", "VTE - Vientiane", "VVI - Santa Cruz", "WAW - Warsaw", "WDH - Windhoek", "WLG - Wellington", "XIY - Xi'an", "XMN - Xiamen", "YUL - Montréal", "YVR - Vancouver", "YYZ - Toronto", "ZAG - Zagreb", "ZNZ - Zanzibar", "ZRH - Zurich"].sort();

    return (
        <>
            <Head title="Search Flights" />

            <div className="min-h-screen flex bg-cover bg-center bg-fixed text-white" style={{ backgroundImage: `url(${backgroundImageUrl})` }}>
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
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                            </svg>
                            Fuel Calculator
                        </Link>

                        {/* ✅ DIGITAL VAULT LINK ADDED */}
                        <Link href={route('vault.index')} className="flex items-center px-4 py-3 hover:bg-white/10 rounded-xl text-white/80 hover:text-white transition-all">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.744c0 3.89 2.335 7.235 5.687 8.712.35.154.711.285 1.082.392l.452.13a1.46 1.46 0 00.558 0l.452-.13c.37-.107.732-.238 1.082-.392 3.352-1.477 5.687-4.822 5.687-8.712 0-1.316-.212-2.583-.6-3.765L12 2.714z" />
                            </svg>
                            Digital Vault
                        </Link>
                    </nav>

                    <div className="p-4 border-t border-white/10">
                        <Link href={route('logout')} method="post" as="button" className="w-full flex items-center justify-center px-4 py-3 bg-red-500/50 hover:bg-red-500/70 border border-white/20 rounded-xl transition-all font-bold">Log Out</Link>
                    </div>
                </aside>

                <main className="flex-1 flex flex-col h-screen overflow-y-auto relative">
                    <header className="h-24 flex items-center justify-end px-8 bg-black/20 backdrop-blur-md border-b border-white/10">
                        <div className="flex items-center space-x-4 bg-white/10 px-4 py-2 rounded-full border border-white/20">
                            <span className="font-medium text-white drop-shadow-sm">{auth.user.name}</span>
                            <div className="h-8 w-8 bg-[#1B3822] rounded-full border-2 border-white flex items-center justify-center font-bold">
                                {auth.user.name.charAt(0)}
                            </div>
                        </div>
                    </header>

                    <div className="p-8 max-w-4xl mx-auto w-full">
                        <div className="bg-black/40 backdrop-blur-xl border border-white/20 rounded-[30px] shadow-2xl p-8 sm:p-12">
                            <div className="mb-8 border-b border-white/10 pb-6">
                                <h2 className="text-3xl font-bold text-white tracking-wide">Search Flights</h2>
                                <p className="text-white/70 mt-2">Find the best one-way flights for your journey.</p>
                            </div>

                            {searchError && (
                                <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-4 rounded-xl flex items-start mb-8 shadow-lg">
                                    <svg className="w-6 h-6 mr-3 shrink-0 mt-0.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    <p className="font-medium">{searchError}</p>
                                </div>
                            )}

                            <form onSubmit={submit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">Flying From (City or Airport)</label>
                                        <select required value={data.origin} onChange={e => setData('origin', e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] [&>option]:text-black">
                                            <option value="" disabled className="text-gray-400">Select Departure Airport</option>
                                            {airports.map(airport => (
                                                <option key={`origin-${airport}`} value={airport} disabled={airport === data.destination}>{airport}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">Flying To (City or Airport)</label>
                                        <select required value={data.destination} onChange={e => setData('destination', e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] [&>option]:text-black">
                                            <option value="" disabled className="text-gray-400">Select Arrival Airport</option>
                                            {airports.map(airport => (
                                                <option key={`dest-${airport}`} value={airport} disabled={airport === data.origin}>{airport}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">Departure Date</label>
                                        <input type="date" min={today} required value={data.departure_date} onChange={e => setData('departure_date', e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] [color-scheme:dark]" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">Passengers</label>
                                        <input type="number" min="1" max="10" required value={data.passengers} onChange={e => setData('passengers', e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822]" />
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-white/10">
                                    <button type="submit" disabled={processing} className="w-full py-4 bg-[#1B3822]/80 hover:bg-[#1B3822] border border-white/20 text-white rounded-xl font-bold text-lg shadow-lg shadow-[#1B3822]/20 transition-all duration-300 flex justify-center items-center">
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                                        Search Flights
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}