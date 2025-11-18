import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Building2, CheckCircle, Clock, Heart, Plane, Shield, TrendingUp, Users } from 'lucide-react';

export default function Welcome() {
    return (
        <>
            <Head title="Welcome - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:bg-gradient-to-br dark:from-[#0a1826] dark:via-[#101c2c] dark:to-[#0a1826]">
                {/* Background Pattern */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="animate-blob absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-400 opacity-20 mix-blend-multiply blur-xl filter"></div>
                    <div className="animate-blob animation-delay-2000 absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-green-400 opacity-20 mix-blend-multiply blur-xl filter"></div>
                    <div className="animate-blob animation-delay-4000 absolute top-40 left-40 h-80 w-80 rounded-full bg-blue-300 opacity-20 mix-blend-multiply blur-xl filter"></div>
                </div>

                <div className="relative z-10">
                    {/* Header */}
                    <header className="px-6 py-4">
                        <div className="mx-auto flex max-w-7xl items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500">
                                    <Building2 className="h-6 w-6 text-white" />
                                </div>
                                <span className="text-xl font-bold text-gray-800">HRIS RS Mata</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Link href="/login">
                                    <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50">
                                        Sign In
                                    </Button>
                                </Link>
                                <Link href="/register">
                                    <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700">
                                        Get Started
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </header>

                    {/* Hero Section */}
                    <section className="px-6 py-20">
                        <div className="mx-auto max-w-7xl text-center">
                            <h1 className="mb-6 text-5xl font-bold text-gray-800 md:text-6xl dark:text-white">
                                Modern HR Management
                                <span className="block">for Healthcare</span>
                            </h1>
                            <p className="mx-auto mb-8 max-w-3xl text-xl text-gray-600">
                                Comprehensive HRIS system designed specifically for healthcare institutions. Manage your workforce efficiently with
                                our modern, secure, and user-friendly platform.
                            </p>
                            <div className="flex flex-col justify-center gap-4 sm:flex-row">
                                <Link href="/login">
                                    <Button
                                        size="lg"
                                        className="bg-gradient-to-r from-blue-600 to-green-600 px-8 py-4 text-lg text-white hover:from-blue-700 hover:to-green-700"
                                    >
                                        Access HRIS Dashboard
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </Link>
                                <Button size="lg" variant="outline" className="border-blue-200 px-8 py-4 text-lg text-blue-700 hover:bg-blue-50">
                                    Learn More
                                </Button>
                            </div>
                        </div>
                    </section>

                    {/* Features Section */}
                    <section className="px-6 py-20">
                        <div className="mx-auto max-w-7xl">
                            <div className="mb-16 text-center">
                                <h2 className="mb-4 text-3xl font-bold text-gray-800 dark:text-white">Complete HR Solution</h2>
                                <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-200">
                                    Everything you need to manage your healthcare workforce in one integrated platform
                                </p>
                            </div>

                            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                                <Card className="border-0 bg-white/80 shadow-lg transition-all duration-300 hover:shadow-xl dark:border dark:border-[#1e293b] dark:bg-[#10151b] dark:shadow-lg">
                                    <CardHeader>
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                                            <Users className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                                        </div>
                                        <CardTitle className="text-xl dark:text-white">Employee Management</CardTitle>
                                        <CardDescription className="text-gray-600 dark:text-gray-200">
                                            Complete employee profiles, documents, and career tracking
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="text-gray-600 dark:text-gray-200">
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Employee profiles & documents
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Career development tracking
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Medical certifications
                                            </li>
                                        </ul>
                                    </CardContent>
                                </Card>

                                <Card className="border-0 bg-white/80 shadow-lg transition-all duration-300 hover:shadow-xl dark:border dark:border-[#1e293b] dark:bg-[#10151b] dark:shadow-lg">
                                    <CardHeader>
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
                                            <Clock className="h-6 w-6 text-green-600 dark:text-green-300" />
                                        </div>
                                        <CardTitle className="text-xl dark:text-white">Attendance Tracking</CardTitle>
                                        <CardDescription className="text-gray-600 dark:text-gray-200">
                                            Real-time attendance monitoring and reporting
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="text-gray-600 dark:text-gray-200">
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Daily attendance tracking
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Overtime management
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Monthly reports
                                            </li>
                                        </ul>
                                    </CardContent>
                                </Card>

                                <Card className="border-0 bg-white/80 shadow-lg transition-all duration-300 hover:shadow-xl dark:border dark:border-[#1e293b] dark:bg-[#10151b] dark:shadow-lg">
                                    <CardHeader>
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                                            <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                                        </div>
                                        <CardTitle className="text-xl dark:text-white">Performance Analytics</CardTitle>
                                        <CardDescription className="text-gray-600 dark:text-gray-200">
                                            KPI tracking and performance evaluation tools
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="text-gray-600 dark:text-gray-200">
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                KPI monitoring
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Performance reviews
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Goal setting
                                            </li>
                                        </ul>
                                    </CardContent>
                                </Card>

                                <Card className="border-0 bg-white/80 shadow-lg transition-all duration-300 hover:shadow-xl dark:border dark:border-[#1e293b] dark:bg-[#10151b] dark:shadow-lg">
                                    <CardHeader>
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
                                            <Plane className="h-6 w-6 text-green-600 dark:text-green-300" />
                                        </div>
                                        <CardTitle className="text-xl dark:text-white">Business Travel</CardTitle>
                                        <CardDescription className="text-gray-600 dark:text-gray-200">
                                            Complete travel request and approval workflow
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="text-gray-600 dark:text-gray-200">
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Travel request management
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Approval workflow
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Cost tracking
                                            </li>
                                        </ul>
                                    </CardContent>
                                </Card>

                                <Card className="border-0 bg-white/80 shadow-lg transition-all duration-300 hover:shadow-xl dark:border dark:border-[#1e293b] dark:bg-[#10151b] dark:shadow-lg">
                                    <CardHeader>
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                                            <Heart className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                                        </div>
                                        <CardTitle className="text-xl dark:text-white">Benefits Management</CardTitle>
                                        <CardDescription className="text-gray-600 dark:text-gray-200">
                                            BPJS and employee benefits administration
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="text-gray-600 dark:text-gray-200">
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                BPJS enrollment
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Health benefits
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Insurance management
                                            </li>
                                        </ul>
                                    </CardContent>
                                </Card>

                                <Card className="border-0 bg-white/80 shadow-lg transition-all duration-300 hover:shadow-xl dark:border dark:border-[#1e293b] dark:bg-[#10151b] dark:shadow-lg">
                                    <CardHeader>
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
                                            <Shield className="h-6 w-6 text-green-600 dark:text-green-300" />
                                        </div>
                                        <CardTitle className="text-xl dark:text-white">Security & Compliance</CardTitle>
                                        <CardDescription className="text-gray-600 dark:text-gray-200">
                                            Role-based access control and data protection
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="text-gray-600 dark:text-gray-200">
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Role-based permissions
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Data encryption
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500 dark:text-green-300" />
                                                Audit trails
                                            </li>
                                        </ul>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="px-6 py-20">
                        <div className="mx-auto max-w-4xl text-center">
                            <Card className="border-0 bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-2xl">
                                <CardContent className="p-12">
                                    <h2 className="mb-4 text-3xl font-bold">Ready to Transform Your HR Management?</h2>
                                    <p className="mb-8 text-xl text-blue-100">
                                        Join healthcare institutions that trust our HRIS platform for efficient workforce management
                                    </p>
                                    <div className="flex flex-col justify-center gap-4 sm:flex-row">
                                        <Link href="/login">
                                            <Button size="lg" className="bg-white px-8 py-4 text-lg text-blue-600 hover:bg-gray-100">
                                                Get Started Now
                                                <ArrowRight className="ml-2 h-5 w-5" />
                                            </Button>
                                        </Link>
                                        <Button size="lg" className="hover:bg-gray-10 bg-black px-8 py-4 text-lg text-white">
                                            Contact Sales
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </section>

                    {/* Footer */}
                    <footer className="border-t border-gray-200 px-6 py-12">
                        <div className="mx-auto max-w-7xl text-center">
                            <div className="mb-4 flex items-center justify-center space-x-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-green-500">
                                    <Building2 className="h-5 w-5 text-white" />
                                </div>
                                <span className="text-lg font-semibold text-gray-800">HRIS Rumah Sakit Mata</span>
                            </div>
                            <p className="text-gray-600">© 2024 HRIS RS Mata. All rights reserved.</p>
                        </div>
                    </footer>
                </div>
            </div>
        </>
    );
}
