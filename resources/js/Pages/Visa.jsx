import { Head, Link, useForm } from '@inertiajs/react';

export default function Visa({ auth }) {
    const backgroundImageUrl = '/images/bg.jpg.jpg';

    const { data, setData, post, processing } = useForm({
        destination: '',
        first_name: '',
        last_name: '',
        passport_number: '',
        nationality: '',
        phone_code: '+1',
        phone_number: '',
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('visa.store'));
        alert('Visa Application Submitted Successfully! (This is a preview)');
    };

    const countries = ["Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"];

    const countryCodes = [{ code: "+1", country: "USA/Canada" }, { code: "+7", country: "Russia/Kazakhstan" }, { code: "+20", country: "Egypt" }, { code: "+27", country: "South Africa" }, { code: "+33", country: "France" }, { code: "+34", country: "Spain" }, { code: "+39", country: "Italy" }, { code: "+44", country: "UK" }, { code: "+49", country: "Germany" }, { code: "+52", country: "Mexico" }, { code: "+55", country: "Brazil" }, { code: "+61", country: "Australia" }, { code: "+64", country: "New Zealand" }, { code: "+65", country: "Singapore" }, { code: "+81", country: "Japan" }, { code: "+82", country: "South Korea" }, { code: "+86", country: "China" }, { code: "+91", country: "India" }, { code: "+92", country: "Pakistan" }, { code: "+93", country: "Afghanistan" }, { code: "+94", country: "Sri Lanka" }, { code: "+98", country: "Iran" }, { code: "+212", country: "Morocco" }, { code: "+234", country: "Nigeria" }, { code: "+254", country: "Kenya" }, { code: "+351", country: "Portugal" }, { code: "+353", country: "Ireland" }, { code: "+380", country: "Ukraine" }, { code: "+971", country: "UAE" }, { code: "+972", country: "Israel" }, { code: "+966", country: "Saudi Arabia" }];

    return (
        <>
            <Head title="Apply for Visa" />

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

                        <Link href={route('visa')} className="flex items-center px-4 py-3 bg-[#1B3822]/60 rounded-xl border border-white/20 text-white shadow-lg transition-all">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" /></svg>
                            Visa
                        </Link>

                        <Link href={route('flights')} className="flex items-center px-4 py-3 hover:bg-white/10 rounded-xl text-white/80 hover:text-white transition-all">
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
                                <h2 className="text-3xl font-bold text-white tracking-wide">E-Visa Application</h2>
                                <p className="text-white/70 mt-2">Fill out the details below accurately to apply for your travel visa.</p>
                            </div>

                            <form onSubmit={submit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-white mb-2">Destination Country</label>
                                    <select required value={data.destination} onChange={e => setData('destination', e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] [&>option]:text-black">
                                        <option value="" disabled>Select the country you are visiting</option>
                                        {countries.map(country => (
                                            <option key={country} value={country}>{country}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">First Name (As per Passport)</label>
                                        <input type="text" required value={data.first_name} onChange={e => setData('first_name', e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] placeholder-white/30" placeholder="John" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">Last Name</label>
                                        <input type="text" required value={data.last_name} onChange={e => setData('last_name', e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] placeholder-white/30" placeholder="Doe" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">Passport Number</label>
                                        <input type="text" required value={data.passport_number} onChange={e => setData('passport_number', e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] placeholder-white/30" placeholder="A1234567" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">Nationality</label>
                                        <select required value={data.nationality} onChange={e => setData('nationality', e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] [&>option]:text-black">
                                            <option value="" disabled>Select your nationality</option>
                                            {countries.map(country => (
                                                <option key={country} value={country}>{country}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">Phone Number</label>
                                        <div className="flex space-x-2">
                                            <select value={data.phone_code} onChange={e => setData('phone_code', e.target.value)} className="w-1/3 bg-white/10 border border-white/20 text-white rounded-xl px-2 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] [&>option]:text-black">
                                                {countryCodes.map(c => (
                                                    <option key={c.code} value={c.code}>{c.code} ({c.country})</option>
                                                ))}
                                            </select>
                                            <input type="tel" required value={data.phone_number} onChange={e => setData('phone_number', e.target.value)} className="w-2/3 bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] placeholder-white/30" placeholder="000 000 0000" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">Email Address</label>
                                        <input type="email" required value={data.email} onChange={e => setData('email', e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] placeholder-white/30" placeholder="john@example.com" />
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-white/10">
                                    <button type="submit" disabled={processing} className="w-full py-4 bg-[#1B3822]/80 hover:bg-[#1B3822] border border-white/20 text-white rounded-xl font-bold text-lg shadow-lg shadow-[#1B3822]/20 transition-all duration-300 flex justify-center items-center">
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                        Submit Application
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