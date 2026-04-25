import { Link } from '@inertiajs/react';
import { Head } from '@inertiajs/react';

export default function Welcome(props) {
    // 1. PLACE YOUR BACKGROUND IMAGE FILE PATH HERE (e.g., '/images/your-bg.jpg')
    const backgroundImageUrl = '/images/bg.jpg.jpg';

    return (
        <>
            <Head title="Welcome" />

            {/* MAIN PAGE CONTAINER: Perfectly centers the glass card both horizontally and vertically */}
            <div
                className="flex min-h-screen w-full items-center justify-center p-4 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backgroundImageUrl})` }}
            >
                {/* GLASS CARD CONTAINER: The frosted-glass panel from your image */}
                <div className="flex flex-col items-center justify-center text-center w-full max-w-2xl p-10 sm:p-16 space-y-10 rounded-[40px] border border-white/20 bg-white/20 shadow-2xl shadow-black/30 backdrop-blur-xl">
                    
                    {/* LOGO CONTAINER */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                        {/* 2. PLACE YOUR LOGO FILE PATH HERE */}
                        <img 
                            src="/images/logo.png.png" 
                            alt="TRIPORG Logo" 
                            className="w-full h-full object-contain"
                        />
                    </div>

                    {/* BRANDING TEXT */}
                    <div className="space-y-4">
                        <h1 className="text-5xl sm:text-6xl font-bold text-[#1B3822]">
                            TRIPORG
                        </h1>
                        <p className="text-xl sm:text-2xl font-medium text-white">
                            Organize Your Travel Plans Easily
                        </p>
                    </div>

                    {/* BUTTON CONTAINER: Arranges buttons side-by-side and centers them */}
                    <div className="flex items-center justify-center gap-1 pt-4 w-full">
                        
                        {/* GLASSY GREEN BUTTON - LOG IN */}
                        <Link
                            href={route('login')}
                            className="px-10 py-4 bg-[#1B3822]/50 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-lg hover:bg-[#1B3822]/70 transition-all duration-300 ease-in-out shadow-lg shadow-[#1B3822]/20"
                        >
                            Log in
                        </Link>

                        {/* GLASSY GREEN BUTTON - REGISTER */}
                        <Link
                            href={route('register')}
                            className="px-10 py-4 bg-[#1B3822]/50 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-lg hover:bg-[#1B3822]/70 transition-all duration-300 ease-in-out shadow-lg shadow-[#1B3822]/20"
                        >
                            Register
                        </Link>
                        
                    </div>
                </div>
            </div>
        </>
    );
}