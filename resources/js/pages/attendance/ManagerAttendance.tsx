import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, ArrowUpRight, Calendar, CheckCircle, Clock, Download, Filter, LogIn, LogOut, Search, TrendingUp, UserCheck, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Manager Attendance',
        href: '/attendance/manager',
    },
];

export default function ManagerAttendance() {
    const { props } = usePage<{
        employee?: { id: number; name: string; email: string; department?: string | null };
        attendance?: any;
        statistics?: {
            monthlyAttendance: number;
            totalWorkingDays: number;
            averageHours: number;
            remainingLeave: number;
            performance: number;
        };
        error?: string;
        allEmployees?: { id: number; name: string; department?: string | null }[];
        allDepartments?: string[];
    }>();

    const employee = (props as any).employee;
    const attendance = (props as any).attendance;
    const statistics = (props as any).statistics;
    const error = (props as any).error;
    const allEmployees = (props as any).allEmployees;
    const allDepartments = (props as any).allDepartments;

    // Robust time formatter: supports 'HH:mm:ss', 'HH:mm', or full datetime strings
    const formatTimeCompact = (value?: string | null) => {
        if (!value) return '-';
        try {
            // If it's a full datetime, try native Date parsing first
            if (value.includes('T') || value.includes(' ')) {
                const dt = new Date(value);
                if (!isNaN(dt.getTime())) {
                    return dt.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
                }
                // Fallback: extract time portion
                const match = value.match(/(\d{2}):(\d{2})(?::(\d{2}))?/);
                if (match) {
                    const h = parseInt(match[1], 10);
                    const m = parseInt(match[2], 10);
                    const d = new Date(2000, 0, 1, h, m);
                    return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
                }
                return '-';
            }
            // Plain time string
            const parts = value.split(':');
            if (parts.length >= 2) {
                const h = parseInt(parts[0], 10);
                const m = parseInt(parts[1], 10);
                const d = new Date(2000, 0, 1, h, m);
                return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
            }
            return '-';
        } catch {
            return '-';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manager Attendance - HRIS Rumah Sakit Mata" />
            <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-blue-50 to-green-50">
                {/* Animated Background Elements */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 h-80 w-80 animate-pulse rounded-full bg-gradient-to-br from-blue-400/20 to-green-400/20 blur-3xl"></div>
                    <div className="absolute -bottom-40 -left-40 h-80 w-80 animate-pulse rounded-full bg-gradient-to-br from-green-400/20 to-blue-400/20 blur-3xl delay-1000"></div>
                    <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 transform animate-pulse rounded-full bg-gradient-to-br from-blue-300/10 to-green-300/10 blur-3xl delay-500"></div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="relative border-b border-red-200 bg-red-50/80 backdrop-blur-sm">
                        <div className="px-6 py-4">
                            <div className="flex items-center space-x-2">
                                <XCircle className="h-5 w-5 text-red-500" />
                                <p className="text-red-700">{error}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Header */}
                <div className="relative border-b border-white/20 bg-white/80 backdrop-blur-sm">
                    <div className="px-6 py-6">
                        <div className="flex items-center justify-between">
                            <div className="space-y-2">
                                <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                    <span className="dark:text-white">Manager Attendance</span>
                                </h1>
                                <p className="text-lg text-gray-600">Kelola kehadiran dan tim Anda</p>
                                <div className="flex items-center space-x-2">
                                    <Badge className="border-0 bg-gradient-to-r from-purple-500 to-blue-500 text-white">
                                        <UserCheck className="mr-1 h-3 w-3" />
                                        Manager Access
                                    </Badge>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Link href="/attendance">
                                    <Button
                                        variant="outline"
                                        className="border-gray-200 text-gray-700 shadow-lg transition-all duration-300 hover:bg-gray-50 hover:shadow-xl"
                                    >
                                        <ArrowLeft className="mr-2 h-4 w-4" />
                                        Back
                                    </Button>
                                </Link>
                                <Button
                                    variant="outline"
                                    className="border-blue-200 text-blue-700 shadow-lg transition-all duration-300 hover:bg-blue-50 hover:shadow-xl"
                                >
                                    <Download className="mr-2 h-4 w-4" />
                                    Export
                                </Button>
                                <Button
                                    onClick={() => (window.location.href = '/clock-in?source=manager')}
                                    className="bg-gradient-to-r from-blue-600 to-green-600 shadow-lg transition-all duration-300 hover:from-blue-700 hover:to-green-700 hover:shadow-xl"
                                >
                                    <LogIn className="mr-2 h-4 w-4" />
                                    Clock In
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative p-6">
                    {/* Statistics Cards */}
                    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <Card className="group border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-2">
                                        <p className="text-sm font-medium text-gray-600">Kehadiran Bulan Ini</p>
                                        <p className="text-3xl font-bold text-gray-800 dark:text-white">{statistics?.monthlyAttendance ?? 0}</p>
                                        <p className="flex items-center text-sm text-gray-500">
                                            <ArrowUpRight className="mr-1 h-4 w-4 text-green-500" />
                                            dari {statistics?.totalWorkingDays ?? 0} hari kerja
                                        </p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                                        <Calendar className="h-6 w-6" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="group border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-2">
                                        <p className="text-sm font-medium text-gray-600">Jam Kerja Rata-rata</p>
                                        <p className="text-3xl font-bold text-gray-800 dark:text-white">{statistics?.averageHours ?? 8.5}</p>
                                        <p className="flex items-center text-sm text-gray-500">
                                            <Clock className="mr-1 h-4 w-4 text-blue-500" />
                                            jam per hari
                                        </p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                                        <Clock className="h-6 w-6" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="group border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-2">
                                        <p className="text-sm font-medium text-gray-600">Cuti Tersisa</p>
                                        <p className="text-3xl font-bold text-gray-800 dark:text-white">{statistics?.remainingLeave ?? 12}</p>
                                        <p className="flex items-center text-sm text-gray-500">
                                            <Calendar className="mr-1 h-4 w-4 text-blue-500" />
                                            hari tersisa
                                        </p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                                        <Calendar className="h-6 w-6" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="group border-0 bg-gradient-to-br from-white/90 to-white/70 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-2">
                                        <p className="text-sm font-medium text-gray-600">Kinerja</p>
                                        <p className="text-3xl font-bold text-gray-800 dark:text-white">{statistics?.performance ?? 0}%</p>
                                        <p className="flex items-center text-sm text-gray-500">
                                            <TrendingUp className="mr-1 h-4 w-4 text-blue-500" />
                                            Kinerja bulan ini
                                        </p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                                        <TrendingUp className="h-6 w-6" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Today's Status */}
                    <Card className="mb-6 border-0 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
                        <CardContent className="p-6">
                            <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-white">Status Hari Ini</h3>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                <div className="flex items-center space-x-4 rounded-lg bg-green-50 p-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white">
                                        <LogIn className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Clock In</p>
                                        <p className="text-lg font-semibold text-gray-800 dark:text-white">08:00 AM</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4 rounded-lg bg-blue-50 p-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white">
                                        <LogOut className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Clock Out</p>
                                        <p className="text-lg font-semibold text-gray-800 dark:text-white">05:00 PM</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4 rounded-lg bg-blue-50 p-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white">
                                        <Clock className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Total Jam</p>
                                        <p className="text-lg font-semibold text-gray-800 dark:text-white">9 jam</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Search and Filter */}
                    <Card className="mb-6 border-0 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
                        <CardContent className="p-6">
                            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                <div className="relative flex-1">
                                    <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
                                    <Input
                                        placeholder="Cari berdasarkan tanggal atau status..."
                                        className="border-gray-300 pl-10 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" className="border-blue-200 text-blue-700 shadow-sm hover:bg-blue-50">
                                        <Calendar className="mr-2 h-4 w-4" />
                                        Bulan Ini
                                    </Button>
                                    <Button variant="outline" className="border-green-200 text-green-700 shadow-sm hover:bg-green-50">
                                        <Filter className="mr-2 h-4 w-4" />
                                        Filter
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Work Schedule Table */}
                    <Card className="mb-6 border-0 bg-white/80 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
                        <CardContent className="p-6">
                            <div className="mb-4 flex items-center space-x-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Clock className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">Work Schedule</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Standard working hours and rest periods for all shifts</p>
                                </div>
                            </div>
                            
                            <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-600">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-blue-900/20 dark:to-emerald-900/20">
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Shift Time</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Work Hours</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Rest Time</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">Total Hours</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                                        <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            <td className="px-6 py-4 text-sm font-medium text-blue-600 dark:text-blue-400">06:00 AM</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">06:00 - 15:00</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">10:00 - 11:00</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">8 hours</td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            <td className="px-6 py-4 text-sm font-medium text-blue-600 dark:text-blue-400">07:00 AM</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">07:00 - 16:00</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">11:00 - 12:00</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">8 hours</td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            <td className="px-6 py-4 text-sm font-medium text-blue-600 dark:text-blue-400">08:00 AM</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">08:00 - 17:00</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">12:00 - 13:00</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">8 hours</td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                            <td className="px-6 py-4 text-sm font-medium text-blue-600 dark:text-blue-400">09:00 AM</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">09:00 - 18:00</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">13:00 - 14:00</td>
                                            <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">8 hours</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            
                            <div className="mt-6 grid gap-4 md:grid-cols-2">
                                <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500">
                                            <Clock className="h-4 w-4 text-white" />
                                        </div>
                                        <div className="text-sm text-blue-700 dark:text-blue-300">
                                            <p className="font-medium mb-2">Shift Guidelines:</p>
                                            <ul className="list-disc list-inside space-y-1 text-xs">
                                                <li>All shifts include a mandatory 1-hour rest period</li>
                                                <li>Total working hours per day: 8 hours (excluding rest)</li>
                                                <li>Please arrive on time according to your shift</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="rounded-lg bg-emerald-50 p-4 dark:bg-emerald-900/20">
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500">
                                            <CheckCircle className="h-4 w-4 text-white" />
                                        </div>
                                        <div className="text-sm text-emerald-700 dark:text-emerald-300">
                                            <p className="font-medium mb-2">Attendance Rules:</p>
                                            <ul className="list-disc list-inside space-y-1 text-xs">
                                                <li>Clock in within 15 minutes of shift start</li>
                                                <li>Late arrivals are automatically detected</li>
                                                <li>Use the Clock In/Out page for daily attendance</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Attendance Records */}
                    <div className="grid gap-6">
                        <Card className="border-0 bg-white/80 shadow-lg backdrop-blur-sm">
                            <CardContent className="p-6">
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Riwayat Absensi</h3>
                                    <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50">
                                        Lihat Semua
                                    </Button>
                                </div>

                                <div className="space-y-4">
                                    {(attendance?.data ?? []).slice(0, 4).map((rec: any, idx: number) => {
                                        const dateObj = new Date(rec.date);
                                        const hari = new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(dateObj);
                                        const tanggal = new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }).format(
                                            dateObj,
                                        );
                                        const checkIn = formatTimeCompact(rec.check_in);
                                        const checkOut = formatTimeCompact(rec.check_out);
                                        const isPresent = rec.status === 'present';
                                        const isLate = rec.status === 'late';
                                        const isAbsent = rec.status === 'absent';
                                        const leftBorder = isPresent ? 'border-green-500' : isLate ? 'border-yellow-500' : 'border-red-500';
                                        const badgeClass = isPresent
                                            ? 'bg-green-100 text-green-800'
                                            : isLate
                                              ? 'bg-yellow-100 text-yellow-800'
                                              : 'bg-red-100 text-red-800';

                                        return (
                                            <div
                                                key={idx}
                                                className={`flex items-center justify-between rounded-lg border-l-4 ${leftBorder} bg-gradient-to-r from-white to-blue-50 p-4`}
                                            >
                                                <div className="flex items-center space-x-4">
                                                    <div
                                                        className={`flex h-10 w-10 items-center justify-center rounded-full ${isPresent ? 'bg-green-500' : isLate ? 'bg-yellow-500' : 'bg-red-500'} text-white`}
                                                    >
                                                        {isAbsent ? <XCircle className="h-5 w-5" /> : <CheckCircle className="h-5 w-5" />}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold text-gray-800 dark:text-white">{hari}</h4>
                                                        <p className="text-sm text-gray-600">{tanggal}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm font-medium text-gray-800 dark:text-white">
                                                        {checkIn !== '-' || checkOut !== '-' ? `${checkIn} - ${checkOut}` : '-'}
                                                    </p>
                                                    <p className="text-sm text-gray-600">
                                                        {rec.overtime_hours ? `${rec.overtime_hours}h lembur` : rec.notes ? rec.notes : '-'}
                                                    </p>
                                                    <Badge className={badgeClass}>{isPresent ? 'Hadir' : isLate ? 'Terlambat' : 'Tidak hadir'}</Badge>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </div>
        </AppLayout>
    );
}












