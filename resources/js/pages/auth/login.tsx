import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Head, Link, useForm } from '@inertiajs/react';
import { Building2, Clock, Eye, EyeOff, Plane, Shield, TrendingUp, Users } from 'lucide-react';
import { useState } from 'react';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <>
            <Head title="Login - HRIS Rumah Sakit Mata" />
            <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-green-50 p-4 dark:bg-[#101c2c] dark:bg-none">
                {/* Animated gradient background for dark mode */}
                <div
                    className="animate-gradient pointer-events-none absolute inset-0 z-0 hidden dark:block"
                    style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0ea5e9 40%, #22d3ee 70%, #16a34a 100%)', opacity: 0.5 }}
                />
                {/* Floating elements for depth in dark mode */}
                <div className="absolute top-1/4 left-1/4 z-0 hidden h-48 w-48 rounded-full bg-gradient-to-br from-blue-500/20 to-green-500/20 blur-3xl dark:block" />
                <div className="absolute right-1/4 bottom-1/4 z-0 hidden h-32 w-32 rounded-full bg-gradient-to-br from-blue-500/20 to-green-500/20 blur-2xl dark:block" />
                <div className="relative z-10 w-full max-w-6xl">
                    <div className="grid items-center gap-8 lg:grid-cols-2">
                        {/* Left Side - Login Form */}
                        <div className="flex justify-center">
                            <Card className="w-full max-w-md border-0 bg-white/80 shadow-2xl backdrop-blur-sm dark:border dark:border-blue-400/30 dark:bg-slate-800/80 dark:shadow-blue-900/40">
                                <CardHeader className="pb-8 text-center">
                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-green-500">
                                        <Building2 className="h-8 w-8 text-white" />
                                    </div>
                                    <CardTitle className="text-2xl font-bold text-gray-800 dark:text-white">HRIS Rumah Sakit Mata</CardTitle>
                                    <CardDescription className="text-gray-600 dark:text-gray-300">
                                        Sistem Informasi Sumber Daya Manusia
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <form onSubmit={submit} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="email" className="font-medium text-gray-700">
                                                Email Address
                                            </Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                value={data.email}
                                                onChange={(e) => setData('email', e.target.value)}
                                                className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                                placeholder="admin@rsmata.com"
                                                required
                                            />
                                            {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="password" className="font-medium text-gray-700">
                                                Password
                                            </Label>
                                            <div className="relative">
                                                <Input
                                                    id="password"
                                                    type={showPassword ? 'text' : 'password'}
                                                    value={data.password}
                                                    onChange={(e) => setData('password', e.target.value)}
                                                    className="border-gray-300 pr-10 focus:border-blue-500 focus:ring-blue-500"
                                                    placeholder="Enter your password"
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                                >
                                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                </button>
                                            </div>
                                            {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <Checkbox
                                                    id="remember"
                                                    checked={data.remember}
                                                    onCheckedChange={(checked) => setData('remember', checked as any)}
                                                />
                                                <Label htmlFor="remember" className="text-sm text-gray-600 dark:text-gray-300">
                                                    Remember me
                                                </Label>
                                            </div>
                                            <Link
                                                href="/forgot-password"
                                                className="text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                                            >
                                                Forgot password?
                                            </Link>
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={processing}
                                            className="w-full transform rounded-lg bg-gradient-to-r from-blue-600 to-green-600 py-3 font-semibold text-white transition-all duration-200 hover:scale-105 hover:from-blue-700 hover:to-green-700"
                                        >
                                            {processing ? 'Signing in...' : 'Sign in to HRIS'}
                                        </Button>
                                    </form>

                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">
                                            Don't have an account?{' '}
                                            <Link href="/register" className="font-medium text-blue-600 hover:text-blue-800">
                                                Sign up
                                            </Link>
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Side - Feature Showcase */}
                        <div className="hidden lg:block">
                            <div className="space-y-8">
                                <div className="text-center lg:text-left">
                                    <h1 className="mb-4 text-4xl font-bold text-gray-800">Modern HR Management</h1>
                                    <p className="mb-8 text-xl text-gray-600">
                                        Comprehensive HRIS system designed specifically for healthcare institutions
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="rounded-xl border border-white/20 bg-white/60 p-6 backdrop-blur-sm dark:border dark:border-[#1e293b] dark:bg-[#10151b] dark:backdrop-blur-none">
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                                            <Users className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                                        </div>
                                        <h3 className="mb-2 font-semibold text-gray-800 dark:text-white">Employee Management</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-200">
                                            Complete employee profiles, documents, and career tracking
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-white/20 bg-white/60 p-6 backdrop-blur-sm dark:border dark:border-[#1e293b] dark:bg-[#10151b] dark:backdrop-blur-none">
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
                                            <Clock className="h-6 w-6 text-green-600 dark:text-green-300" />
                                        </div>
                                        <h3 className="mb-2 font-semibold text-gray-800 dark:text-white">Attendance Tracking</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-200">Real-time attendance monitoring and reporting</p>
                                    </div>

                                    <div className="rounded-xl border border-white/20 bg-white/60 p-6 backdrop-blur-sm dark:border dark:border-[#1e293b] dark:bg-[#10151b] dark:backdrop-blur-none">
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                                            <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                                        </div>
                                        <h3 className="mb-2 font-semibold text-gray-800 dark:text-white">Performance Analytics</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-200">KPI tracking and performance evaluation tools</p>
                                    </div>

                                    <div className="rounded-xl border border-white/20 bg-white/60 p-6 backdrop-blur-sm dark:border dark:border-[#1e293b] dark:bg-[#10151b] dark:backdrop-blur-none">
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
                                            <Plane className="h-6 w-6 text-green-600 dark:text-green-300" />
                                        </div>
                                        <h3 className="mb-2 font-semibold text-gray-800 dark:text-white">Business Travel</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-200">Complete travel request and approval workflow</p>
                                    </div>
                                </div>

                                <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-green-600 p-6 text-white">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="mb-2 text-xl font-semibold">Ready to Get Started?</h3>
                                            <p className="text-blue-100">Access your HRIS dashboard and manage your workforce efficiently</p>
                                        </div>
                                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                                            <Shield className="h-8 w-8" />
                                        </div>
                                    </div>
                                </div>

                                {/* Test Accounts Info */}
                                <div className="rounded-xl border border-white/20 bg-white/60 p-6 backdrop-blur-sm dark:border dark:border-[#1e293b] dark:bg-[#10151b] dark:backdrop-blur-none">
                                    <h4 className="mb-3 font-semibold text-gray-800 dark:text-white">Test Accounts:</h4>
                                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-200">
                                        <div className="mb-3">
                                            <h5 className="mb-2 font-medium text-blue-600 text-gray-800 dark:text-blue-400 dark:text-white">
                                                Administrative Accounts:
                                            </h5>
                                            <div className="space-y-1 pl-2">
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>Admin:</strong> admin@rsmata.com
                                                    </span>
                                                    <span className="text-blue-600 dark:text-blue-400">Full Access</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>HR Manager:</strong> hr@rsmata.com
                                                    </span>
                                                    <span className="text-green-600 dark:text-green-400">HR Access</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>Director:</strong> director@rsmata.com
                                                    </span>
                                                    <span className="text-blue-600 dark:text-blue-400">Strategic</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <h5 className="mb-2 font-medium text-gray-800 text-green-600 dark:text-green-400 dark:text-white">
                                                Medical Staff - Doctors:
                                            </h5>
                                            <div className="space-y-1 pl-2">
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>Dr. Sarah Wilson:</strong> sarah.wilson@rsmata.com
                                                    </span>
                                                    <span className="text-green-600 dark:text-green-400">Ophthalmologist</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>Dr. John Doe:</strong> john.doe@rsmata.com
                                                    </span>
                                                    <span className="text-green-600 dark:text-green-400">Ophthalmologist</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>Dr. Michael Chen:</strong> michael.chen@rsmata.com
                                                    </span>
                                                    <span className="text-green-600 dark:text-green-400">Ophthalmologist</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <h5 className="mb-2 font-medium text-blue-600 text-gray-800 dark:text-blue-400 dark:text-white">
                                                Medical Staff - Nurses:
                                            </h5>
                                            <div className="space-y-1 pl-2">
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>Nurse Mike Johnson:</strong> mike.johnson@rsmata.com
                                                    </span>
                                                    <span className="text-blue-600 dark:text-blue-400">Registered Nurse</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>Nurse Jennifer Davis:</strong> jennifer.davis@rsmata.com
                                                    </span>
                                                    <span className="text-blue-600 dark:text-blue-400">Registered Nurse</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <h5 className="mb-2 font-medium text-blue-600 text-gray-800 dark:text-blue-400 dark:text-white">
                                                Corporate Employees - IT:
                                            </h5>
                                            <div className="space-y-1 pl-2">
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>Alex Thompson:</strong> alex.thompson@rsmata.com
                                                    </span>
                                                    <span className="text-blue-600 dark:text-blue-400">IT Manager</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>David Park:</strong> david.park@rsmata.com
                                                    </span>
                                                    <span className="text-blue-600 dark:text-blue-400">System Admin</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <h5 className="mb-2 font-medium text-blue-600 text-gray-800 dark:text-blue-400 dark:text-white">
                                                Corporate Employees - Finance:
                                            </h5>
                                            <div className="space-y-1 pl-2">
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>Sarah Lee:</strong> sarah.lee@rsmata.com
                                                    </span>
                                                    <span className="text-blue-600 dark:text-blue-400">Finance Manager</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>James Wilson:</strong> james.wilson@rsmata.com
                                                    </span>
                                                    <span className="text-blue-600 dark:text-blue-400">Accountant</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <h5 className="mb-2 font-medium text-gray-800 text-purple-600 dark:text-purple-300 dark:text-white">
                                                Contract Employees:
                                            </h5>
                                            <div className="space-y-1 pl-2">
                                                <div className="flex items-center justify-between gap-2">
                                                    <span>
                                                        <strong>Ethan Lee (IT):</strong> ethan.lee@rsmata.com
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setData('email', 'ethan.lee@rsmata.com');
                                                            setData('password', 'password');
                                                        }}
                                                        className="rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white hover:bg-blue-700"
                                                    >
                                                        Use
                                                    </button>
                                                </div>
                                                <div className="flex items-center justify-between gap-2">
                                                    <span>
                                                        <strong>Olivia Perez (Finance):</strong> olivia.perez@rsmata.com
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setData('email', 'olivia.perez@rsmata.com');
                                                            setData('password', 'password');
                                                        }}
                                                        className="rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white hover:bg-blue-700"
                                                    >
                                                        Use
                                                    </button>
                                                </div>
                                                <div className="flex items-center justify-between gap-2">
                                                    <span>
                                                        <strong>Noah Scott (Marketing):</strong> noah.scott@rsmata.com
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setData('email', 'noah.scott@rsmata.com');
                                                            setData('password', 'password');
                                                        }}
                                                        className="rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white hover:bg-blue-700"
                                                    >
                                                        Use
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <h5 className="mb-2 font-medium text-gray-800 text-green-600 dark:text-green-400 dark:text-white">
                                                Corporate Employees - Marketing:
                                            </h5>
                                            <div className="space-y-1 pl-2">
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>Kevin Martinez:</strong> kevin.martinez@rsmata.com
                                                    </span>
                                                    <span className="text-green-600 dark:text-green-400">Marketing Manager</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>
                                                        <strong>Rachel Green:</strong> rachel.green@rsmata.com
                                                    </span>
                                                    <span className="text-green-600 dark:text-green-400">Marketing Specialist</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="border-t border-gray-300 pt-2 dark:border-gray-600">
                                            <div className="flex justify-between">
                                                <span>
                                                    <strong>Password:</strong> password
                                                </span>
                                                <span className="text-gray-500 dark:text-gray-400">All accounts</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
