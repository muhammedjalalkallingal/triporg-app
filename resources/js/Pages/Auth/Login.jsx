import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const backgroundImageUrl = '/images/bg.jpg.jpg';

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Log in" />

            {/* MAIN PAGE CONTAINER (Same as Welcome.jsx) */}
            <div
                className="flex min-h-screen w-full items-center justify-center p-4 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backgroundImageUrl})` }}
            >
                {/* GLASS CARD CONTAINER (Scaled down max-width for a form) */}
                <div className="flex flex-col w-full max-w-md p-8 sm:p-10 space-y-6 rounded-[40px] border border-white/20 bg-white/20 shadow-2xl shadow-black/30 backdrop-blur-xl">
                    
                    {/* Small Branding Header */}
                    <div className="flex flex-col items-center justify-center text-center space-y-2 mb-4">
                        <img src="/images/logo.png.png" alt="TRIPORG Logo" className="w-16 h-16 object-contain" />
                        <h2 className="text-3xl font-bold text-[#1B3822]">Welcome Back</h2>
                    </div>

                    {status && <div className="mb-4 text-sm font-medium text-green-400">{status}</div>}

                    <form onSubmit={submit} className="flex flex-col space-y-5">
                        {/* Email Input */}
                        <div>
                            <InputLabel htmlFor="email" value="Email" className="!text-white font-medium" />
                            <TextInput
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className="mt-1 block w-full !bg-white/20 !border-white/30 !text-white focus:!ring-white/50 focus:!border-white/50 rounded-xl"
                                autoComplete="username"
                                isFocused={true}
                                onChange={(e) => setData('email', e.target.value)}
                            />
                            <InputError message={errors.email} className="mt-2 !text-red-300" />
                        </div>

                        {/* Password Input */}
                        <div>
                            <InputLabel htmlFor="password" value="Password" className="!text-white font-medium" />
                            <TextInput
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className="mt-1 block w-full !bg-white/20 !border-white/30 !text-white focus:!ring-white/50 focus:!border-white/50 rounded-xl"
                                autoComplete="current-password"
                                onChange={(e) => setData('password', e.target.value)}
                            />
                            <InputError message={errors.password} className="mt-2 !text-red-300" />
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center justify-between pt-2">
                            <label className="flex items-center">
                                <Checkbox
                                    name="remember"
                                    checked={data.remember}
                                    className="!bg-white/20 !border-white/30 checked:!bg-[#1B3822]"
                                    onChange={(e) => setData('remember', e.target.checked)}
                                />
                                <span className="ms-2 text-sm text-white drop-shadow-sm">Remember me</span>
                            </label>

                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="text-sm text-white underline hover:text-gray-200 focus:outline-none drop-shadow-sm"
                                >
                                    Forgot password?
                                </Link>
                            )}
                        </div>

                        {/* GLASSY GREEN BUTTON - SUBMIT */}
                        <div className="pt-4">
                            <button 
                                disabled={processing}
                                className="w-full py-4 bg-[#1B3822]/50 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-lg hover:bg-[#1B3822]/70 transition-all duration-300 ease-in-out shadow-lg shadow-[#1B3822]/20"
                            >
                                Log in
                            </button>
                        </div>
                        
                        <div className="text-center pt-2">
                            <span className="text-white/80 text-sm">Don't have an account? </span>
                            <Link href={route('register')} className="text-white font-bold hover:underline">
                                Register here
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}