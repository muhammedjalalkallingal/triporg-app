import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';

export default function FuelCalculator({ auth }) {
    const backgroundImageUrl = '/images/bg.jpg.jpg';
    const [distance, setDistance] = useState('');
    const [efficiency, setEfficiency] = useState('');
    const [price, setPrice] = useState('');
    const [result, setResult] = useState(null);

    const calculateFuel = (e) => {
        e.preventDefault();
        const dist = parseFloat(distance);
        const eff = parseFloat(efficiency);
        const prc = parseFloat(price);

        if (dist > 0 && eff > 0 && prc > 0) {
            const fuelRequired = dist / eff;
            const totalCost = fuelRequired * prc;
            setResult({
                cost: totalCost.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
                litres: fuelRequired.toFixed(2)
            });
        }
    };

    return (
        <>
            <Head title="Fuel Calculator" />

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
                        <Link href={route('flights')} className="flex items-center px-4 py-3 hover:bg-white/10 rounded-xl text-white/80 hover:text-white transition-all">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>
                            Flights
                        </Link>

                        <Link href={route('fuel.calculator')} className="flex items-center px-4 py-3 bg-[#1B3822]/60 rounded-xl border border-white/20 text-white shadow-lg transition-all">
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
                                <h2 className="text-3xl font-bold text-white tracking-wide">Fuel Cost Calculator</h2>
                                <p className="text-white/70 mt-2">Estimate the fuel expense for your road trip.</p>
                            </div>

                            <form onSubmit={calculateFuel} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-white mb-2">Trip Distance (km)</label>
                                    <input type="number" required value={distance} onChange={(e) => setDistance(e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] placeholder-white/30" placeholder="e.g. 500" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">Fuel Efficiency (km/L)</label>
                                        <input type="number" required value={efficiency} onChange={(e) => setEfficiency(e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] placeholder-white/30" placeholder="e.g. 15" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-white mb-2">Fuel Price (₹ Per Litre)</label>
                                        <input type="number" required value={price} onChange={(e) => setPrice(e.target.value)} className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-4 py-3 focus:ring-[#1B3822] focus:border-[#1B3822] placeholder-white/30" placeholder="e.g. 102" />
                                    </div>
                                </div>
                                <div className="pt-6 border-t border-white/10">
                                    <button type="submit" className="w-full py-4 bg-[#1B3822]/80 hover:bg-[#1B3822] border border-white/20 text-white rounded-xl font-bold text-lg shadow-lg shadow-[#1B3822]/20 transition-all duration-300 flex justify-center items-center">
                                        Calculate Cost
                                    </button>
                                </div>
                            </form>

                            {result && (
                                <div className="mt-8 p-6 bg-[#1B3822]/30 border border-white/20 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <h3 className="text-xl font-semibold text-white mb-4">Estimated Trip Result</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                                            <p className="text-white/60 text-sm uppercase tracking-wider">Total Cost</p>
                                            <p className="text-3xl font-bold text-green-400">₹ {result.cost}</p>
                                        </div>
                                        <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                                            <p className="text-white/60 text-sm uppercase tracking-wider">Fuel Required</p>
                                            <p className="text-3xl font-bold text-white">{result.litres} <span className="text-lg font-normal">Litres</span></p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}