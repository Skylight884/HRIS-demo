import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { ArrowUpRight, Calendar, CheckCircle, Clock, Download, Filter, LogIn, LogOut, Search, TrendingUp, XCircle } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Absensi Saya',
        href: '/my-attendance',
    },
];

export default function MyAttendanceIndex() {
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
            // Handle null or empty values
            if (!value || value === 'null' || value === 'undefined') return '-';
            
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

    // Get attendance records - fix the data access
    const attendanceRecords = attendance?.data ?? attendance ?? [];

    // Format date for display
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    // Format time for display
    const formatTime = (timeString: string | null) => {
        if (!timeString) return '-';
        return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    // Get status color classes
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'present':
                return 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300';
            case 'late':
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300';
            case 'absent':
                return 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900/40 dark:text-gray-300';
        }
    };

    // Get status icon
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'present':
                return <CheckCircle className="h-4 w-4" />;
            case 'late':
                return <Clock className="h-4 w-4" />;
            case 'absent':
                return <XCircle className="h-4 w-4" />;
            default:
                return <Clock className="h-4 w-4" />;
        }
    };

    // Filter records to show only current week
    const getCurrentWeekRecords = () => {
        const now = new Date();
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - now.getDay() + (now.getDay() === 0 ? -6 : 1)); // Monday as start of week
        startOfWeek.setHours(0, 0, 0, 0);
        
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6); // Sunday
        endOfWeek.setHours(23, 59, 59, 999);
        
        return attendanceRecords.filter((record: any) => {
            const recordDate = new Date(record.date);
            return recordDate >= startOfWeek && recordDate <= endOfWeek;
        });
    };

    // Filter records to show only previous week
    const getPreviousWeekRecords = () => {
        const now = new Date();
        const startOfCurrentWeek = new Date(now);
        startOfCurrentWeek.setDate(now.getDate() - now.getDay() + (now.getDay() === 0 ? -6 : 1)); // Monday as start of current week
        
        // Calculate start of previous week
        const startOfPreviousWeek = new Date(startOfCurrentWeek);
        startOfPreviousWeek.setDate(startOfPreviousWeek.getDate() - 7); // Go back one week
        startOfPreviousWeek.setHours(0, 0, 0, 0);
        
        // Calculate end of previous week (Sunday)
        const endOfPreviousWeek = new Date(startOfPreviousWeek);
        endOfPreviousWeek.setDate(startOfPreviousWeek.getDate() + 6); // Sunday
        endOfPreviousWeek.setHours(23, 59, 59, 999);
        
        return attendanceRecords.filter((record: any) => {
            const recordDate = new Date(record.date);
            return recordDate >= startOfPreviousWeek && recordDate <= endOfPreviousWeek;
        });
    };

    const weeklyRecords = getCurrentWeekRecords();
    const previousWeekRecords = getPreviousWeekRecords();

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Absensi Saya - HRIS Rumah Sakit Mata" />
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
                                    <span className="dark:text-white">Absensi Saya</span>
                                </h1>
                                <p className="text-lg text-gray-600">Kelola kehadiran dan catatan absensi pribadi</p>
                                <div className="flex items-center space-x-2">
                                    <Badge className="border-0 bg-gradient-to-r from-blue-500 to-green-500 text-white">
                                        <Clock className="mr-1 h-3 w-3" />
                                        Personal Attendance
                                    </Badge>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Button
                                    variant="outline"
                                    className="border-blue-200 text-blue-700 shadow-lg transition-all duration-300 hover:bg-blue-50 hover:shadow-xl"
                                >
                                    <Download className="mr-2 h-4 w-4" />
                                    Export
                                </Button>
                                <Button
                                    onClick={() => (window.location.href = '/clock-in')}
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
                                    <Button
                                        variant="outline"
                                        className="border-blue-200 text-blue-700 hover:bg-blue-50"
                                        onClick={() => (window.location.href = '/my-attendance/history')}
                                    >
                                        Lihat Semua
                                    </Button>
                                </div>

                                {/* Weekly Attendance Records Table - Inside Riwayat Absensi Section */}
                                <div className="mb-6 rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
                                    <div className="mb-4 flex items-center space-x-2">
                                        <Calendar className="h-5 w-5 text-blue-600" />
                                        <h4 className="text-md font-semibold text-gray-800 dark:text-gray-200">Absensi Minggu Ini</h4>
                                    </div>

                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="border-b border-gray-200 dark:border-gray-700">
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Tanggal</th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Status</th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Check In</th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-300">
                                                        Check Out
                                                    </th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Lembur</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                                {weeklyRecords && weeklyRecords.length > 0 ? (
                                                    weeklyRecords.map((record: any, index: number) => (
                                                        <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                                            <td className="px-4 py-2 text-xs text-gray-700 dark:text-gray-300">{record.date ? formatDate(record.date) : '-'}</td>
                                                            <td className="px-4 py-2">
                                                                <span
                                                                    className={`inline-flex items-center space-x-1 rounded-full px-2 py-1 text-xs font-medium ${getStatusColor(record.status)}`}
                                                                >
                                                                    {getStatusIcon(record.status)}
                                                                    <span className="capitalize">{record.status || '-'}</span>
                                                                </span>
                                                            </td>
                                                            <td className="px-4 py-2 text-xs text-gray-700 dark:text-gray-300">
                                                                {formatTime(record.check_in)}
                                                            </td>
                                                            <td className="px-4 py-2 text-xs text-gray-700 dark:text-gray-300">
                                                                {formatTime(record.check_out)}
                                                            </td>
                                                            <td className="px-4 py-2 text-xs text-gray-700 dark:text-gray-300">
                                                                {record.overtime_hours > 0 ? `${record.overtime_hours}h` : '-'}
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={5} className="px-4 py-4 text-center text-xs text-gray-500 dark:text-gray-400">
                                                            Tidak ada data kehadiran untuk minggu ini
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Previous Week Attendance Records Table */}
                                <div className="mb-6 rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
                                    <div className="mb-4 flex items-center space-x-2">
                                        <Calendar className="h-5 w-5 text-green-600" />
                                        <h4 className="text-md font-semibold text-gray-800 dark:text-gray-200">Absensi Minggu Lalu</h4>
                                    </div>

                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="border-b border-gray-200 dark:border-gray-700">
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Tanggal</th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Status</th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Check In</th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-300">
                                                        Check Out
                                                    </th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Lembur</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                                {previousWeekRecords && previousWeekRecords.length > 0 ? (
                                                    previousWeekRecords.map((record: any, index: number) => (
                                                        <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                                            <td className="px-4 py-2 text-xs text-gray-700 dark:text-gray-300">{record.date ? formatDate(record.date) : '-'}</td>
                                                            <td className="px-4 py-2">
                                                                <span
                                                                    className={`inline-flex items-center space-x-1 rounded-full px-2 py-1 text-xs font-medium ${getStatusColor(record.status)}`}
                                                                >
                                                                    {getStatusIcon(record.status)}
                                                                    <span className="capitalize">{record.status || '-'}</span>
                                                                </span>
                                                            </td>
                                                            <td className="px-4 py-2 text-xs text-gray-700 dark:text-gray-300">
                                                                {formatTime(record.check_in)}
                                                            </td>
                                                            <td className="px-4 py-2 text-xs text-gray-700 dark:text-gray-300">
                                                                {formatTime(record.check_out)}
                                                            </td>
                                                            <td className="px-4 py-2 text-xs text-gray-700 dark:text-gray-300">
                                                                {record.overtime_hours > 0 ? `${record.overtime_hours}h` : '-'}
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={5} className="px-4 py-4 text-center text-xs text-gray-500 dark:text-gray-400">
                                                            Tidak ada data kehadiran untuk minggu lalu
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Removed the card-style attendance display as requested */}

                            </CardContent>
                        </Card>
                    </div>

                    {/* Personal Attendance Tracker - Only show if user has permission to view other employees */}
                    {allEmployees && allEmployees.length > 0 && (
                        <div className="mt-8">
                            <div className="mb-6 text-center">
                                <h3 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-2xl font-bold text-transparent">
                                    Personal Attendance Tracker
                                </h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-400">Select an employee to view their detailed attendance history</p>
                            </div>

                            <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                                <div className="relative p-6">
                                    {/* Department Navigation - Only show if multiple departments */}
                                    {allDepartments && allDepartments.length > 1 && (
                                        <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
                                            <button className="rounded-lg bg-gradient-to-r from-blue-500 to-green-500 px-4 py-2 text-sm font-medium text-white shadow-lg transition-all duration-200">
                                                All Departments
                                            </button>
                                            {allDepartments?.map((dept: string) => (
                                                <button
                                                    key={dept}
                                                    className="rounded-lg bg-white/60 px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-white/80 hover:text-blue-600 dark:bg-slate-800/60 dark:text-gray-300 dark:hover:bg-slate-700/60"
                                                >
                                                    {dept}
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                        {allEmployees
                                            .filter((emp: { id: number; name: string; department?: string | null }) => {
                                                // Exclude doctors from personal attendance selection
                                                try {
                                                    return !/^dr\.?\s/i.test(emp.name ?? '');
                                                } catch {
                                                    return true;
                                                }
                                            })
                                            .map((emp: { id: number; name: string; department?: string | null }) => (
                                                <button
                                                    key={emp.id}
                                                    onClick={() => (window.location.href = `/attendance/history/${emp.id}`)}
                                                    className="group relative overflow-hidden rounded-xl border-2 border-gray-200 bg-white transition-all duration-300 hover:scale-105 hover:border-blue-300 hover:shadow-md dark:border-gray-700 dark:bg-slate-900/40 dark:hover:border-blue-400"
                                                >
                                                    <div className="p-4">
                                                        <div className="mb-3 flex items-center justify-between">
                                                            <div className="h-3 w-3 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                                                            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">#{emp.id}</span>
                                                        </div>
                                                        <div className="text-center">
                                                            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-green-500 text-lg font-bold text-white">
                                                                {emp.name.charAt(0).toUpperCase()}
                                                            </div>
                                                            <h4 className="mb-1 text-sm font-semibold text-gray-800 group-hover:text-blue-600 dark:text-gray-200 dark:group-hover:text-blue-400">
                                                                {emp.name}
                                                            </h4>
                                                            <p className="text-xs text-gray-600 dark:text-gray-400">
                                                                {emp.department ?? 'No Department'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </button>
                                            ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}