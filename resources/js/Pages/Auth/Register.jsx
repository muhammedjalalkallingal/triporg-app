import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const backgroundImageUrl = '/images/bg.jpg.jpg';

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Register" />

            {/* MAIN PAGE CONTAINER */}
            <div
                className="flex min-h-screen w-full items-center justify-center p-4 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backgroundImageUrl})` }}
            >
                {/* GLASS CARD CONTAINER */}
                <div className="flex flex-col w-full max-w-md p-8 sm:p-10 space-y-6 rounded-[40px] border border-white/20 bg-white/20 shadow-2xl shadow-black/30 backdrop-blur-xl">
                    
                    {/* Small Branding Header */}
                    <div className="flex flex-col items-center justify-center text-center space-y-2 mb-2">
                        <img src="/images/logo.png.png" alt="TRIPORG Logo" className="w-12 h-12 object-contain" />
                        <h2 className="text-2xl font-bold text-[#1B3822]">Create an Account</h2>
                    </div>

                    <form onSubmit={submit} className="flex flex-col space-y-4">
                        {/* Name Input */}
                        <div>
                            <InputLabel htmlFor="name" value="Name" className="!text-white font-medium" />
                            <TextInput
                                id="name"
                                name="name"
                                value={data.name}
                                className="mt-1 block w-full !bg-white/20 !border-white/30 !text-white focus:!ring-white/50 focus:!border-white/50 rounded-xl"
                                autoComplete="name"
                                isFocused={true}
                                onChange={(e) => setData('name', e.target.value)}
                                required
                            />
                            <InputError message={errors.name} className="mt-2 !text-red-300" />
                        </div>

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
                                onChange={(e) => setData('email', e.target.value)}
                                required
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
                                autoComplete="new-password"
                                onChange={(e) => setData('password', e.target.value)}
                                required
                            />
                            <InputError message={errors.password} className="mt-2 !text-red-300" />
                        </div>

                        {/* Confirm Password Input */}
                        <div>
                            <InputLabel htmlFor="password_confirmation" value="Confirm Password" className="!text-white font-medium" />
                            <TextInput
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                value={data.password_confirmation}
                                className="mt-1 block w-full !bg-white/20 !border-white/30 !text-white focus:!ring-white/50 focus:!border-white/50 rounded-xl"
                                autoComplete="new-password"
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                required
                            />
                            <InputError message={errors.password_confirmation} className="mt-2 !text-red-300" />
                        </div>

                        {/* GLASSY GREEN BUTTON - SUBMIT */}
                        <div className="pt-4">
                            <button 
                                disabled={processing}
                                className="w-full py-4 bg-[#1B3822]/50 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-lg hover:bg-[#1B3822]/70 transition-all duration-300 ease-in-out shadow-lg shadow-[#1B3822]/20"
                            >
                                Register
                            </button>
                        </div>

                        <div className="text-center pt-2">
                            <span className="text-white/80 text-sm">Already registered? </span>
                            <Link href={route('login')} className="text-white font-bold hover:underline">
                                Log in
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}