import React from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';

export default function DigitalVault({ auth, documents }) {
    const backgroundImageUrl = '/images/bg.jpg.jpg';

    const { data, setData, post, processing, reset } = useForm({
        document_type: 'Passport',
        full_name: '',
        document_number: '',
        dob: '',
        expiry_date: '',
        file: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('vault.store'), {
            onSuccess: () => { 
                reset(); 
                alert('Document Saved Successfully!'); 
            }
        });
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this document?')) {
            router.delete(route('vault.destroy', id));
        }
    };

    const handleNumberChange = (e) => {
        const val = e.target.value;
        if (data.document_type === 'Aadhar Card') {
            const digitsOnly = val.replace(/\D/g, '');
            if (digitsOnly.length <= 12) {
                setData('document_number', digitsOnly);
            }
        } else {
            setData('document_number', val.toUpperCase());
        }
    };

    return (
        <>
            <Head title="Digital Vault" />
            <div className="min-h-screen flex bg-cover bg-center bg-fixed text-white" style={{ backgroundImage: `url(${backgroundImageUrl})` }}>
                
                {/* SIDEBAR */}
                <aside className="w-64 hidden md:flex flex-col bg-black/40 backdrop-blur-xl border-r border-white/10 shadow-2xl">
                    <div className="h-24 flex items-center justify-center border-b border-white/10">
                        <img src="/images/logo.png.png" alt="TRIPORG Logo" className="h-12 w-auto object-contain mr-3" />
                        <span className="text-2xl font-bold text-white tracking-widest drop-shadow-lg">TRIPORG</span>
                    </div>

                    <nav className="flex-1 px-4 py-8 space-y-3">
                        <Link href={route('dashboard')} className="flex items-center px-4 py-3 hover:bg-white/10 rounded-xl text-white/80 transition-all font-medium">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                            Dashboard
                        </Link>
                        <Link href={route('visa')} className="flex items-center px-4 py-3 hover:bg-white/10 rounded-xl text-white/80 transition-all font-medium">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" /></svg>
                            Visa
                        </Link>
                        <Link href={route('flights')} className="flex items-center px-4 py-3 hover:bg-white/10 rounded-xl text-white/80 transition-all font-medium">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>
                            Flights
                        </Link>
                        <Link href={route('fuel.calculator')} className="flex items-center px-4 py-3 hover:bg-white/10 rounded-xl text-white/80 transition-all font-medium">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>
                            Fuel Calculator
                        </Link>
                        <Link href={route('vault.index')} className="flex items-center px-4 py-3 bg-[#1B3822]/60 rounded-xl border border-white/20 text-white shadow-lg transition-all font-medium">
                            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.744c0 3.89 2.335 7.235 5.687 8.712.35.154.711.285 1.082.392l.452.13a1.46 1.46 0 00.558 0l.452-.13c.37-.107.732-.238 1.082-.392 3.352-1.477 5.687-4.822 5.687-8.712 0-1.316-.212-2.583-.6-3.765L12 2.714z" /></svg>
                            Digital Vault
                        </Link>
                    </nav>

                    <div className="p-4 border-t border-white/10">
                        <Link href={route('logout')} method="post" as="button" className="w-full flex items-center justify-center px-4 py-3 bg-red-500/50 hover:bg-red-500/70 border border-white/20 rounded-xl transition-all font-bold">Log Out</Link>
                    </div>
                </aside>

                <main className="flex-1 flex flex-col h-screen overflow-y-auto relative text-white">
                    <header className="h-24 flex items-center justify-end px-8 bg-black/20 backdrop-blur-md border-b border-white/10 shrink-0">
                        <div className="flex items-center space-x-4 bg-white/10 px-4 py-2 rounded-full border border-white/20">
                            <span className="font-medium text-white">{auth?.user?.name || 'User'}</span>
                            <div className="h-8 w-8 bg-[#1B3822] rounded-full border-2 border-white flex items-center justify-center font-bold">
                                {auth?.user?.name?.charAt(0) || 'U'}
                            </div>
                        </div>
                    </header>

                    <div className="p-8 max-w-6xl mx-auto w-full pb-20">
                        {/* UPLOAD FORM */}
                        <div className="bg-black/40 backdrop-blur-xl border border-white/20 rounded-[30px] p-8 mb-10 shadow-2xl">
                            <h2 className="text-2xl font-bold mb-6 tracking-tight text-white">Add New Document</h2>
                            <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="flex flex-col">
                                    <label className="text-xs text-white/60 mb-1 ml-1 uppercase font-bold tracking-widest">Document Type</label>
                                    <select 
                                        value={data.document_type} 
                                        onChange={e => setData({ ...data, document_type: e.target.value, document_number: '' })} 
                                        className="bg-white/10 border-white/20 rounded-xl text-white px-4 py-3 focus:ring-[#1B3822] focus:border-white font-semibold [&>option]:text-black"
                                    >
                                        <option value="Passport">Passport</option>
                                        <option value="Aadhar Card">Aadhar Card</option>
                                    </select>
                                </div>

                                <div className="flex flex-col">
                                    <label className="text-xs text-white/60 mb-1 ml-1 uppercase font-bold tracking-widest">Full Name</label>
                                    <input 
                                        type="text" 
                                        placeholder="Full Name" 
                                        value={data.full_name} 
                                        onChange={e => setData('full_name', e.target.value)} 
                                        className="bg-white/10 border-white/20 rounded-xl text-white placeholder-white/40 px-4 py-3 focus:ring-[#1B3822] focus:border-white font-semibold" 
                                        required
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className="text-xs text-white/60 mb-1 ml-1 uppercase font-bold tracking-widest">Document Number</label>
                                    <input 
                                        type="text" 
                                        placeholder={data.document_type === 'Aadhar Card' ? "12 Digit Number" : "Passport Number"} 
                                        value={data.document_number} 
                                        onChange={handleNumberChange} 
                                        className="bg-white/10 border-white/20 rounded-xl text-white placeholder-white/40 px-4 py-3 focus:ring-[#1B3822] focus:border-white font-semibold" 
                                        required
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label className="text-xs text-white/60 mb-1 ml-1 uppercase font-bold tracking-widest">Date of Birth</label>
                                    <input 
                                        type="date" 
                                        value={data.dob} 
                                        onChange={e => setData('dob', e.target.value)} 
                                        className="bg-white/10 border-white/20 rounded-xl text-white px-4 py-3 [color-scheme:dark] focus:ring-[#1B3822] focus:border-white font-semibold" 
                                        required
                                    />
                                </div>

                                {data.document_type === 'Passport' && (
                                    <div className="flex flex-col">
                                        <label className="text-xs text-white/60 mb-1 ml-1 uppercase font-bold tracking-widest">Expiry Date</label>
                                        <input 
                                            type="date" 
                                            value={data.expiry_date} 
                                            onChange={e => setData('expiry_date', e.target.value)} 
                                            className="bg-white/10 border-white/20 rounded-xl text-white px-4 py-3 [color-scheme:dark] focus:ring-[#1B3822] focus:border-white font-semibold" 
                                            required
                                        />
                                    </div>
                                )}

                                <div className="md:col-span-2">
                                    <label className="block text-sm text-white/60 mb-2 ml-1">Upload Document (PDF Only)</label>
                                    <input 
                                        type="file" 
                                        onChange={e => setData('file', e.target.files[0])} 
                                        className="w-full bg-white/5 border-dashed border-2 border-white/20 p-4 rounded-xl text-white font-medium cursor-pointer" 
                                        accept=".pdf" 
                                        required
                                    />
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={processing} 
                                    className="md:col-span-2 py-4 bg-[#1B3822]/80 hover:bg-[#1B3822] border border-white/30 rounded-xl font-bold transition-all shadow-lg active:scale-[0.98] text-white text-lg tracking-widest uppercase"
                                >
                                    {processing ? 'Processing...' : 'Save to Vault'}
                                </button>
                            </form>
                        </div>

                        {/* DIGITAL CARDS */}
                        <h2 className="text-xl font-bold mb-6 text-white/70 tracking-widest uppercase">Your Digital Cards</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-white">
                            {documents.map(doc => (
                                <div key={doc.id} className="relative group bg-gradient-to-br from-[#1B3822] via-[#2d5a38] to-[#C0C0C0] p-7 rounded-[24px] aspect-[1.58/1] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20 overflow-hidden transition-all hover:scale-[1.03]">
                                    
                                    {/* DELETE ICON */}
                                    <button 
                                        onClick={() => handleDelete(doc.id)}
                                        className="absolute top-4 right-4 z-20 p-2 bg-black/20 hover:bg-red-600 hover:text-white rounded-full text-white transition-all opacity-0 group-hover:opacity-100 shadow-sm"
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>

                                    {/* CARD HEADER */}
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 leading-none">Secure Vault</span>
                                            <span className="text-[12px] font-bold tracking-tight text-white mt-1 uppercase">Triporg Exclusive</span>
                                        </div>
                                        <span className="text-[11px] font-black bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider">{doc.document_type}</span>
                                    </div>

                                    {/* CARD BODY */}
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-[9px] font-black uppercase tracking-[0.15em] text-white/40">Full Name</p>
                                            <p className="font-bold text-xl uppercase tracking-wider drop-shadow-md truncate">{doc.full_name}</p>
                                        </div>
                                        
                                        <div className="flex justify-between items-end">
                                            <div>
                                                <p className="text-[9px] font-black uppercase tracking-[0.15em] text-white/40">Number</p>
                                                <p className="font-mono font-bold text-lg tracking-[0.05em]">{doc.document_number}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[9px] font-black uppercase tracking-[0.15em] text-white/40">Birth Date</p>
                                                <p className="font-bold text-sm">{doc.dob ? new Date(doc.dob).toLocaleDateString('en-GB') : 'N/A'}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* CARD FOOTER */}
                                    <div className="mt-6 flex justify-between items-center border-t border-white/10 pt-4">
                                        <div className="flex gap-4">
                                            {doc.document_type === 'Passport' && doc.expiry_date && (
                                                <div>
                                                    <p className="text-[9px] font-black uppercase tracking-[0.1em] text-white/40">Valid Until</p>
                                                    <p className="text-[11px] font-bold italic">
                                                        {new Date(doc.expiry_date).toLocaleDateString('en-GB')}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                        
                                        {/* SHOW PDF BUTTON - ALWAYS VISIBLE */}
                                        <a 
                                            href={`/storage/${doc.file_path || doc.file}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="bg-white text-[#1B3822] text-[10px] px-4 py-2 rounded-lg hover:bg-gray-200 transition-all font-black uppercase tracking-widest shadow-lg flex items-center gap-2"
                                        >
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                            Show PDF
                                        </a>
                                    </div>

                                    {/* ANIMATED EFFECTS */}
                                    <div className="absolute top-0 -left-full w-[150%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[35deg] group-hover:left-[100%] transition-all duration-1000 pointer-events-none"></div>
                                    <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}