import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Activity, AlertCircle, ArrowLeft, BarChart3, Calendar, CalendarDays, CheckCircle, Clock, PieChart, XCircle, Zap, CalendarRange } from 'lucide-react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Absensi & Kehadiran',
        href: '/attendance',
    },
    {
        title: 'Riwayat Karyawan',
        href: '#',
    },
];

export default function AttendanceHistory({
    employee,
    attendanceHistory,
    pagination,
    statistics,
    monthlyData,
    weeklyPattern,
    currentYearWeeklyPattern,
    overtimeData,
    userRole,
}: any) {
    // Get initial values from URL parameters - Default to current month
    const urlParams = new URLSearchParams(window.location.search);
    const currentDate = new Date();
    const rawInitialYear = urlParams.get('year') ? Number(urlParams.get('year')) : currentDate.getFullYear();
    const excludedYears = new Set([2017, 2018, 2019]);
    const initialYear = excludedYears.has(rawInitialYear) ? currentDate.getFullYear() : rawInitialYear;
    
    // Default to current month if no URL parameters
    const initialMonth = urlParams.get('month') ? Number(urlParams.get('month')) : (urlParams.get('year') ? null : currentDate.getMonth() + 1);
    const initialStartDate = urlParams.get('start_date') || '';
    const initialEndDate = urlParams.get('end_date') || '';

    const [selectedYear, setSelectedYear] = useState(initialYear);
    const [selectedMonth, setSelectedMonth] = useState<number | null>(initialMonth);
    const [startDate, setStartDate] = useState(initialStartDate);
    const [endDate, setEndDate] = useState(initialEndDate);
    const [dateRangeMode, setDateRangeMode] = useState(false);

    // Apply initial filter on page load if no URL parameters
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        if (!urlParams.get('year') && !urlParams.get('month') && !urlParams.get('start_date') && !urlParams.get('end_date')) {
            // If no URL parameters, apply the default monthly filter (current month)
            applyFilters(initialYear, initialMonth, '', '');
        }
    }, []);

    // Function to apply filters and reload data
    const applyFilters = (year: number, month: number | null, startDateParam: string = '', endDateParam: string = '') => {
        const params: any = {
            page: 1,
        };

        // If using date range mode
        if (dateRangeMode && startDateParam && endDateParam) {
            params.start_date = startDateParam;
            params.end_date = endDateParam;
        } else {
            // Use year/month filters
            if (year) {
                params.year = year;
            }
            if (month) {
                params.month = month;
            }
        }

        // Only navigate if employee exists
        if (employee?.id) {
            router.get(
                `/attendance/history/${employee.id}`,
                params,
                { preserveState: true, preserveScroll: true, replace: true },
            );
        } else {
            // For general attendance history, use the history route
            router.get('/attendance/history', params, { preserveState: true, preserveScroll: true, replace: true });
        }
    };

    // Generate year options from 8 years ago to current year
    const currentYear = new Date().getFullYear();
    const maxYearsBack = 8;
    const startYear = currentYear - maxYearsBack;

    // Generate year options from start year to current year
    const yearOptions = [];
    for (let year = currentYear; year >= startYear; year--) {
        if (!excludedYears.has(year)) {
            yearOptions.push(year);
        }
    }

    // Generate month options
    const monthOptions = [
        { value: null, label: 'Semua Bulan' },
        { value: 1, label: 'Januari' },
        { value: 2, label: 'Februari' },
        { value: 3, label: 'Maret' },
        { value: 4, label: 'April' },
        { value: 5, label: 'Mei' },
        { value: 6, label: 'Juni' },
        { value: 7, label: 'Juli' },
        { value: 8, label: 'Agustus' },
        { value: 9, label: 'September' },
        { value: 10, label: 'Oktober' },
        { value: 11, label: 'November' },
        { value: 12, label: 'Desember' },
    ];

    // No need to filter locally since backend handles filtering
    const filteredHistory = attendanceHistory || [];

    // Use statistics from backend (already filtered)
    // Fix: Calculate unique dates for totalDays instead of counting all records
    const uniqueDates = [...new Set(attendanceHistory?.map((record: any) => record.date) || [])];
    const filteredStats = {
        totalDays: uniqueDates.length,
        presentDays: attendanceHistory?.filter((record: any) => record.status === 'present').length || 0,
        lateDays: attendanceHistory?.filter((record: any) => record.status === 'late').length || 0,
        absentDays: attendanceHistory?.filter((record: any) => record.status === 'absent').length || 0,
        attendanceRate: statistics?.attendanceRate || 0,
        ...statistics
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const formatTime = (timeString: string | null) => {
        if (!timeString) return '-';
        return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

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

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'present':
                return <CheckCircle className="h-4 w-4" />;
            case 'late':
                return <Clock className="h-4 w-4" />;
            case 'absent':
                return <XCircle className="h-4 w-4" />;
            default:
                return <AlertCircle className="h-4 w-4" />;
        }
    };

    // Derive weekly insights and percentages for visualization
    const weeklyEntries = Object.entries(weeklyPattern || {}) as [string, any][];
    const weeklyWithRatio = weeklyEntries
        .map(([day, data]) => {
            const total = Number(data.total || 0);
            const presentPct = total > 0 ? Math.round((data.present / total) * 100) : 0;
            const latePct = total > 0 ? Math.round((data.late / total) * 100) : 0;
            const absentPct = total > 0 ? 100 - presentPct - latePct : 0;
            return { day, ...data, presentPct, latePct, absentPct };
        })
        .sort((a, b) => {
            const dayOrder = { Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6, Sunday: 7 };
            return (dayOrder[a.day as keyof typeof dayOrder] || 0) - (dayOrder[b.day as keyof typeof dayOrder] || 0);
        });

    // Current year (2025) weekly pattern calculation
    const currentYearEntries = Object.entries(currentYearWeeklyPattern || {}) as [string, any][];
    const currentYearWithRatio = currentYearEntries
        .map(([day, data]) => {
            const total = Number(data.total || 0);
            const presentPct = total > 0 ? Math.round((data.present / total) * 100) : 0;
            const latePct = total > 0 ? Math.round((data.late / total) * 100) : 0;
            const absentPct = total > 0 ? 100 - presentPct - latePct : 0;
            return { day, ...data, presentPct, latePct, absentPct };
        })
        .sort((a, b) => {
            const dayOrder = { Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6, Sunday: 7 };
            return (dayOrder[a.day as keyof typeof dayOrder] || 0) - (dayOrder[b.day as keyof typeof dayOrder] || 0);
        });

    const insight = (() => {
        const byPresent = [...weeklyWithRatio].sort((a, b) => b.present - a.present);
        const byLate = [...weeklyWithRatio].sort((a, b) => b.late - a.late);
        const byRate = [...weeklyWithRatio].sort((a, b) => b.presentPct - a.presentPct);
        return {
            mostPresentDay: byPresent[0]?.day ?? '-',
            mostLateDay: byLate[0]?.day ?? '-',
            bestAttendanceDay: byRate[0]?.day ?? '-',
        };
    })();

    const mostPresentData = weeklyWithRatio.find((d) => d.day === insight.mostPresentDay);
    const mostLateData = weeklyWithRatio.find((d) => d.day === insight.mostLateDay);
    const bestAttendanceData = weeklyWithRatio.find((d) => d.day === insight.bestAttendanceDay);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Riwayat Kehadiran - ${employee.name} - HRIS Rumah Sakit Mata`} />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-[#1a2a3a] dark:to-[#2a3a4a]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header with Back Button */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <Link
                                    href={userRole === 'user' ? '/my-attendance' : '/attendance'}
                                    className="group flex items-center space-x-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                                    Kembali
                                </Link>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Riwayat Kehadiran</h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Analisis lengkap kehadiran karyawan dengan filter bulanan dan rentang tanggal
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Employee Profile Card */}
                    <div className="mb-8">
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="relative p-6">
                                <div className="flex items-center space-x-6">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-green-500 text-2xl font-bold text-white shadow-lg">
                                        {employee.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{employee.name}</h2>
                                        <p className="text-lg text-gray-600 dark:text-gray-400">{employee.department || 'Tidak ada departemen'}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-500">
                                            ID: #{employee.id} • Bergabung sejak {employee.created_at ? formatDate(employee.created_at) : 'N/A'}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-bold text-green-600 dark:text-green-400">{filteredStats.attendanceRate}%</div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Tingkat Kehadiran</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Date Filters */}
                    <div className="mb-8">
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="p-6">
                                <div className="mb-4 flex items-center space-x-2">
                                    <Calendar className="h-5 w-5 text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Filter Riwayat Kehadiran</h3>
                                </div>
                                
                                {/* Info Box */}
                                <div className="mb-4 rounded-lg bg-blue-50 p-3 dark:bg-blue-900/20">
                                    <p className="text-sm text-blue-800 dark:text-blue-200">
                                        💡 <strong>Default:</strong> Halaman ini menampilkan data kehadiran bulan ini secara otomatis. 
                                        Gunakan filter di bawah untuk melihat periode lain atau rentang tanggal khusus.
                                    </p>
                                </div>
                                
                                {/* Filter Mode Toggle */}
                                <div className="mb-4 flex items-center space-x-4">
                                    <button
                                        onClick={() => {
                                            setDateRangeMode(false);
                                            setStartDate('');
                                            setEndDate('');
                                        }}
                                        className={`flex items-center space-x-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                                            !dateRangeMode
                                                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700'
                                        }`}
                                    >
                                        <Calendar className="h-4 w-4" />
                                        <span>Tahun/Bulan</span>
                                    </button>
                                    <button
                                        onClick={() => {
                                            setDateRangeMode(true);
                                            setSelectedMonth(null);
                                        }}
                                        className={`flex items-center space-x-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                                            dateRangeMode
                                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700'
                                        }`}
                                    >
                                        <CalendarRange className="h-4 w-4" />
                                        <span>Rentang Tanggal</span>
                                    </button>
                                </div>

                                {!dateRangeMode ? (
                                    /* Year/Month Filter */
                                    <div className="flex flex-wrap items-center gap-4">
                                        <div className="flex items-center space-x-2">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tahun:</label>
                                            <select
                                                value={selectedYear}
                                                onChange={(e) => {
                                                    const year = Number(e.target.value);
                                                    setSelectedYear(year);
                                                    applyFilters(year, selectedMonth);
                                                }}
                                                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                            >
                                                {yearOptions.map((year) => (
                                                    <option key={year} value={year}>
                                                        {year}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulan:</label>
                                            <select
                                                value={selectedMonth || ''}
                                                onChange={(e) => {
                                                    const month = e.target.value ? Number(e.target.value) : null;
                                                    setSelectedMonth(month);
                                                    applyFilters(selectedYear, month);
                                                }}
                                                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                            >
                                                {monthOptions.map((month) => (
                                                    <option key={month.value || 'all'} value={month.value || ''}>
                                                        {month.label}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                ) : (
                                    /* Date Range Filter */
                                    <div className="flex flex-wrap items-center gap-4">
                                        <div className="flex items-center space-x-2">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tanggal Mulai:</label>
                                            <input
                                                type="date"
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                            />
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Tanggal Akhir:</label>
                                            <input
                                                type="date"
                                                value={endDate}
                                                onChange={(e) => setEndDate(e.target.value)}
                                                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-green-500 focus:ring-2 focus:ring-green-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                            />
                                        </div>
                                        <button
                                            onClick={() => {
                                                if (startDate && endDate) {
                                                    applyFilters(0, null, startDate, endDate);
                                                }
                                            }}
                                            disabled={!startDate || !endDate}
                                            className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed dark:bg-green-500 dark:hover:bg-green-600"
                                        >
                                            Terapkan Filter
                                        </button>
                                    </div>
                                )}
                                
                                <div className="mt-4 flex items-center justify-between">
                                    <button
                                        onClick={() => {
                                            setSelectedYear(new Date().getFullYear());
                                            setSelectedMonth(new Date().getMonth() + 1); // Set to current month
                                            setStartDate('');
                                            setEndDate('');
                                            setDateRangeMode(false);
                                            // Only navigate to employee-specific route if employee exists
                                            if (employee?.id) {
                                                router.get(
                                                    `/attendance/history/${employee.id}`,
                                                    { month: new Date().getMonth() + 1, year: new Date().getFullYear() }, // Default to current month
                                                    { preserveState: true, preserveScroll: true, replace: true },
                                                );
                                            } else {
                                                // For general attendance history, use the index route
                                                router.get(
                                                    '/attendance/history',
                                                    { month: new Date().getMonth() + 1, year: new Date().getFullYear() },
                                                    { preserveState: true, preserveScroll: true, replace: true },
                                                );
                                            }
                                        }}
                                        className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                    >
                                        Reset ke Bulan Ini
                                    </button>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">
                                        Menampilkan: <span className="font-medium">{filteredHistory.length}</span> record dari total{' '}
                                        <span className="font-medium">{pagination?.total || 0}</span>
                                        {dateRangeMode && startDate && endDate ? (
                                            <span className="ml-2 text-green-600 dark:text-green-400">
                                                ({new Date(startDate).toLocaleDateString('id-ID')} - {new Date(endDate).toLocaleDateString('id-ID')})
                                            </span>
                                        ) : selectedMonth ? (
                                            <span className="ml-2 text-blue-600 dark:text-blue-400">
                                                ({monthOptions.find(m => m.value === selectedMonth)?.label} {selectedYear})
                                            </span>
                                        ) : (
                                            <span className="ml-2 text-blue-600 dark:text-blue-400">
                                                (Tahun {selectedYear})
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Statistics Overview */}
                    <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Hari</p>
                                    <p className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{filteredStats.totalDays}</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">Hari kerja</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <Calendar className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Hadir</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{filteredStats.presentDays}</span>
                                    </p>
                                    <p className="text-xs text-blue-600 dark:text-blue-400">Hari tepat waktu</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <CheckCircle className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-yellow-50/50 to-orange-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-yellow-800/20 dark:to-orange-800/20">
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Terlambat</p>
                                    <p className="bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{filteredStats.lateDays}</span>
                                    </p>
                                    <p className="text-xs text-yellow-600 dark:text-yellow-400">Hari terlambat</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 shadow-lg">
                                    <Clock className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-red-50/50 to-pink-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-red-800/20 dark:to-pink-800/20">
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Tidak Hadir</p>
                                    <p className="bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{filteredStats.absentDays}</span>
                                    </p>
                                    <p className="text-xs text-red-600 dark:text-red-400">Hari absen</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-pink-500 shadow-lg">
                                    <XCircle className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Charts Section */}
                    <div className="mb-8 grid gap-8 lg:grid-cols-2">
                        {/* Monthly Attendance Trend */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="p-6">
                                <div className="mb-4 flex items-center space-x-2">
                                    <BarChart3 className="h-5 w-5 text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Tren Kehadiran Bulanan</h3>
                                </div>
                                <div className="space-y-4">
                                    {Object.entries(monthlyData || {})
                                        .sort(([a], [b]) => a.localeCompare(b)) // Sort by month-year key
                                        .map(([monthYear, data]: [string, any]) => {
                                            // Parse the monthYear key (e.g., "2025-09") to display properly
                                            const [year, month] = monthYear.split('-');
                                            const monthIndex = parseInt(month) - 1; // Convert to 0-based index
                                            const monthNames = [
                                                'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
                                                'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
                                            ];
                                            const displayMonth = monthNames[monthIndex];
                                            
                                            return (
                                                <div key={monthYear} className="space-y-2">
                                                    <div className="flex items-center justify-between text-sm">
                                                        <span className="font-medium text-gray-700 dark:text-gray-300">
                                                            {displayMonth} {year}
                                                        </span>
                                                        <span className="text-gray-600 dark:text-gray-400">{data.rate || 0}%</span>
                                                    </div>
                                                    <div className="h-3 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                                                        <div
                                                            className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500"
                                                            style={{ width: `${data.rate || 0}%` }}
                                                        ></div>
                                                    </div>
                                                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                                                        <span>Hadir: {data.present || 0}</span>
                                                        <span>Terlambat: {data.late || 0}</span>
                                                        <span>Absen: {data.absent || 0}</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                </div>
                            </div>
                        </div>

                        {/* Weekly Pattern */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="p-6">
                                <div className="mb-4 flex items-center space-x-2">
                                    <PieChart className="h-5 w-5 text-green-600" />
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Pola Kehadiran Mingguan</h3>
                                </div>
                                <div className="space-y-4">
                                    {/* Legend */}
                                    <div className="flex items-center space-x-4 text-xs text-gray-600 dark:text-gray-400">
                                        <div className="flex items-center space-x-1">
                                            <div className="h-3 w-3 rounded-full bg-green-500"></div>
                                            <span>Hadir</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                                            <span>Terlambat</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <div className="h-3 w-3 rounded-full bg-red-500"></div>
                                            <span>Absen</span>
                                        </div>
                                    </div>
                                    {/* Data */}
                                    {weeklyWithRatio.map((data) => (
                                        <div key={data.day} className="flex items-center justify-between space-x-4">
                                            <span className="font-medium text-gray-700 dark:text-gray-300">{data.day}</span>
                                            <div className="flex h-3 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                                                <div
                                                    className="h-3 rounded-full bg-green-500"
                                                    style={{ width: `${data.presentPct}%` }}
                                                ></div>
                                                <div
                                                    className="h-3 rounded-full bg-yellow-500"
                                                    style={{ width: `${data.latePct}%` }}
                                                ></div>
                                                <div
                                                    className="h-3 rounded-full bg-red-500"
                                                    style={{ width: `${data.absentPct}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Insights Section */}
                    <div className="mb-8 grid gap-8 lg:grid-cols-2">
                        {/* Most Present Day */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="p-6">
                                <div className="mb-4 flex items-center space-x-2">
                                    <CheckCircle className="h-5 w-5 text-green-600" />
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Hari Hadir Terbanyak</h3>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium text-gray-700 dark:text-gray-300">{insight.mostPresentDay}</span>
                                        <span className="text-gray-600 dark:text-gray-400">{mostPresentData?.present || 0}</span>
                                    </div>
                                    <div className="h-3 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                                        <div
                                            className="h-3 rounded-full bg-green-500"
                                            style={{ width: `${mostPresentData?.presentPct || 0}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Most Late Day */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="p-6">
                                <div className="mb-4 flex items-center space-x-2">
                                    <Clock className="h-5 w-5 text-yellow-600" />
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Hari Terlambat Terbanyak</h3>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium text-gray-700 dark:text-gray-300">{insight.mostLateDay}</span>
                                        <span className="text-gray-600 dark:text-gray-400">{mostLateData?.late || 0}</span>
                                    </div>
                                    <div className="h-3 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                                        <div
                                            className="h-3 rounded-full bg-yellow-500"
                                            style={{ width: `${mostLateData?.latePct || 0}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Best Attendance Day */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="p-6">
                                <div className="mb-4 flex items-center space-x-2">
                                    <Zap className="h-5 w-5 text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Hari Kehadiran Terbaik</h3>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium text-gray-700 dark:text-gray-300">{insight.bestAttendanceDay}</span>
                                        <span className="text-gray-600 dark:text-gray-400">{bestAttendanceData?.presentPct || 0}%</span>
                                    </div>
                                    <div className="h-3 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                                        <div
                                            className="h-3 rounded-full bg-blue-500"
                                            style={{ width: `${bestAttendanceData?.presentPct || 0}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Overtime Analysis - Enhanced Creative View */}
                    {Object.keys(overtimeData).length > 0 && (
                        <div className="mb-8">
                            <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-purple-50/50 to-pink-50/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-purple-800/20 dark:to-pink-800/20">
                                <div className="p-6">
                                    <div className="mb-6 flex items-center space-x-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                            <Zap className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">Analisis Lembur Bulanan</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Tren dan pola lembur karyawan per bulan</p>
                                        </div>
                                    </div>

                                    {/* Summary Cards */}
                                    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                                        <div className="rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-600/10 p-4 backdrop-blur-sm dark:from-purple-900/30 dark:to-purple-800/20">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm text-purple-600 dark:text-purple-400">Total Jam Lembur</p>
                                                    <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                                                        {Object.values(overtimeData).reduce((sum: number, month: any) => sum + (month.total_hours || 0), 0)}h
                                                    </p>
                                                </div>
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20">
                                                    <Zap className="h-6 w-6 text-purple-600" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="rounded-2xl bg-gradient-to-br from-pink-500/10 to-pink-600/10 p-4 backdrop-blur-sm dark:from-pink-900/30 dark:to-pink-800/20">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm text-pink-600 dark:text-pink-400">Rata-rata/Bulan</p>
                                                    <p className="text-2xl font-bold text-pink-700 dark:text-pink-300">
                                                        {Object.keys(overtimeData).length > 0 
                                                            ? Math.round(Object.values(overtimeData).reduce((sum: number, month: any) => sum + (month.total_hours || 0), 0) / Object.keys(overtimeData).length) 
                                                            : 0}h
                                                    </p>
                                                </div>
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500/20">
                                                    <BarChart3 className="h-6 w-6 text-pink-600" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="rounded-2xl bg-gradient-to-br from-indigo-500/10 to-indigo-600/10 p-4 backdrop-blur-sm dark:from-indigo-900/30 dark:to-indigo-800/20">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm text-indigo-600 dark:text-indigo-400">Bulan dengan Lembur</p>
                                                    <p className="text-2xl font-bold text-indigo-700 dark:text-indigo-300">{Object.keys(overtimeData).length}</p>
                                                </div>
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/20">
                                                    <Calendar className="h-6 w-6 text-indigo-600" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Overtime Trend Visualization */}
                                    <div className="mb-6 rounded-2xl bg-white/40 p-4 backdrop-blur-sm dark:bg-slate-800/40">
                                        <h4 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">Tren Lembur Bulanan</h4>
                                        <div className="space-y-3">
                                            {Object.entries(overtimeData)
                                                .sort(([a], [b]) => a.localeCompare(b))
                                                .map(([month, data]: [string, any]) => {
                                                    const maxHours = Math.max(...Object.values(overtimeData).map((d: any) => d.total_hours || 0), 1);
                                                    const percentage = ((data.total_hours || 0) / maxHours) * 100;
                                                    
                                                    return (
                                                        <div key={month} className="group">
                                                            <div className="mb-1 flex items-center justify-between text-sm">
                                                                <span className="font-medium text-gray-700 dark:text-gray-300">
                                                                    {new Date(month + '-01').toLocaleDateString('id-ID', {
                                                                        year: 'numeric',
                                                                        month: 'long',
                                                                    })}
                                                                </span>
                                                                <span className="font-bold text-purple-600 dark:text-purple-400">{data.total_hours || 0}h</span>
                                                            </div>
                                                            <div className="h-3 w-full rounded-full bg-gray-200/50 dark:bg-gray-700/50">
                                                                <div 
                                                                    className="h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-700 ease-out group-hover:from-purple-600 group-hover:to-pink-600"
                                                                    style={{ width: `${percentage}%` }}
                                                                ></div>
                                                            </div>
                                                            <div className="mt-1 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                                                                <span>{data.days_with_ot || 0} hari lembur</span>
                                                                <span>Rata-rata {data.avg_hours || 0}h/hari</span>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                        </div>
                                    </div>

                                    {/* Detailed Overtime Data */}
                                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                        {Object.entries(overtimeData)
                                            .sort(([a], [b]) => b.localeCompare(a)) // Sort descending by month
                                            .map(([month, data]: [string, any]) => (
                                                <div 
                                                    key={month} 
                                                    className="transform rounded-2xl bg-white/60 p-4 shadow transition-all duration-300 hover:scale-[1.02] hover:shadow-lg dark:bg-slate-800/60 dark:hover:bg-slate-800/80"
                                                >
                                                    <div className="mb-3 flex items-center justify-between">
                                                        <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                                                            {new Date(month + '-01').toLocaleDateString('id-ID', {
                                                                month: 'long',
                                                                year: 'numeric',
                                                            })}
                                                        </h4>
                                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10">
                                                            <Zap className="h-4 w-4 text-purple-600" />
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="space-y-3">
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-sm text-gray-600 dark:text-gray-400">Total Jam</span>
                                                            <span className="font-bold text-purple-600 dark:text-purple-400">{data.total_hours || 0}h</span>
                                                        </div>
                                                        
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-sm text-gray-600 dark:text-gray-400">Rata-rata/Hari</span>
                                                            <span className="font-bold text-pink-600 dark:text-pink-400">{data.avg_hours || 0}h</span>
                                                        </div>
                                                        
                                                        <div className="flex items-center justify-between">
                                                            <span className="text-sm text-gray-600 dark:text-gray-400">Hari Lembur</span>
                                                            <span className="font-bold text-indigo-600 dark:text-indigo-400">{data.days_with_ot || 0}</span>
                                                        </div>
                                                        
                                                        <div className="pt-2">
                                                            <div className="flex items-center justify-between text-xs">
                                                                <span className="text-gray-500 dark:text-gray-400">Intensitas Lembur</span>
                                                                <span className="font-medium text-gray-700 dark:text-gray-300">
                                                                    {data.total_hours > 20 ? 'Tinggi' : data.total_hours > 10 ? 'Sedang' : 'Rendah'}
                                                                </span>
                                                            </div>
                                                            <div className="mt-1 h-2 w-full rounded-full bg-gray-200/50 dark:bg-gray-700/50">
                                                                <div 
                                                                    className={`h-2 rounded-full ${
                                                                        data.total_hours > 20 
                                                                            ? 'bg-red-500' 
                                                                            : data.total_hours > 10 
                                                                                ? 'bg-yellow-500' 
                                                                                : 'bg-green-500'
                                                                    }`}
                                                                    style={{ width: `${Math.min((data.total_hours || 0) * 5, 100)}%` }}
                                                                ></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>

                                    {/* Insights Summary */}
                                    <div className="mt-6 rounded-2xl bg-gradient-to-br from-purple-500/5 to-pink-500/5 p-4 backdrop-blur-sm dark:from-purple-900/20 dark:to-pink-900/20">
                                        <h4 className="mb-3 text-lg font-semibold text-gray-800 dark:text-gray-200">Ringkasan Analisis</h4>
                                        <div className="grid gap-3 sm:grid-cols-2">
                                            <div className="rounded-xl bg-white/50 p-3 dark:bg-slate-800/50">
                                                <div className="flex items-center space-x-2">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10">
                                                        <Zap className="h-4 w-4 text-purple-600" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Bulan dengan Lembur Tertinggi</p>
                                                        {Object.keys(overtimeData).length > 0 && (
                                                            <p className="text-sm font-bold text-purple-600 dark:text-purple-400">
                                                                {(() => {
                                                                    const maxMonth = Object.entries(overtimeData)
                                                                        .reduce((max, [month, data]: [string, any]) => 
                                                                            (data.total_hours || 0) > (max[1]?.total_hours || 0) ? [month, data] : max, 
                                                                            ['', {}]
                                                                        )[0];
                                                                    return maxMonth 
                                                                        ? new Date(maxMonth + '-01').toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
                                                                        : 'N/A';
                                                                })()}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="rounded-xl bg-white/50 p-3 dark:bg-slate-800/50">
                                                <div className="flex items-center space-x-2">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500/10">
                                                        <BarChart3 className="h-4 w-4 text-pink-600" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Pola Lembur</p>
                                                        <p className="text-sm font-bold text-pink-600 dark:text-pink-400">
                                                            {Object.values(overtimeData).some((data: any) => (data.total_hours || 0) > 20) 
                                                                ? 'Intensif' 
                                                                : Object.values(overtimeData).some((data: any) => (data.total_hours || 0) > 10) 
                                                                    ? 'Moderat' 
                                                                    : 'Rendah'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Detailed Attendance Records */}
                    <div className="mb-8">
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="p-6">
                                <div className="mb-6 flex items-center space-x-2">
                                    <Activity className="h-5 w-5 text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Riwayat Detail Kehadiran</h3>
                                </div>
                                
                                {/* Advanced Filter Section */}
                                <div className="mb-6 rounded-xl bg-gradient-to-r from-blue-50/50 to-green-50/50 p-4 dark:from-blue-900/20 dark:to-green-900/20">
                                    <h4 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Filter Lanjutan</h4>
                                    <div className="grid gap-4 md:grid-cols-4">
                                        {/* Status Filter */}
                                        <div>
                                            <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">Status Kehadiran</label>
                                            <select className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white">
                                                <option value="">Semua Status</option>
                                                <option value="present">Present</option>
                                                <option value="late">Terlambat</option>
                                                <option value="absent">Tidak Hadir</option>
                                            </select>
                                        </div>
                                        
                                        {/* Time Range Filter */}
                                        <div>
                                            <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">Waktu Check In</label>
                                            <select className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white">
                                                <option value="">Semua Waktu</option>
                                                <option value="early">Sebelum 07:00</option>
                                                <option value="ontime">07:00 - 08:00</option>
                                                <option value="late">Setelah 08:00</option>
                                            </select>
                                        </div>
                                        
                                        {/* Overtime Filter */}
                                        <div>
                                            <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">Lembur</label>
                                            <select className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white">
                                                <option value="">Semua</option>
                                                <option value="with_overtime">Dengan Lembur</option>
                                                <option value="no_overtime">Tanpa Lembur</option>
                                            </select>
                                        </div>
                                        
                                        {/* Search by Notes */}
                                        <div>
                                            <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">Cari Catatan</label>
                                            <input
                                                type="text"
                                                placeholder="Cari dalam catatan..."
                                                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
                                            />
                                        </div>
                                    </div>
                                    
                                    {/* Filter Actions */}
                                    <div className="mt-4 flex items-center justify-between">
                                        <div className="flex items-center space-x-2">
                                            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600">
                                                Terapkan Filter
                                            </button>
                                            <button className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700">
                                                Reset
                                            </button>
                                        </div>
                                        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                                            <span>Export:</span>
                                            <button className="rounded bg-green-100 px-2 py-1 text-xs font-medium text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300 dark:hover:bg-green-900/50">
                                                Excel
                                            </button>
                                            <button className="rounded bg-red-100 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300 dark:hover:bg-red-900/50">
                                                PDF
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Quick Stats Above Table */}
                                <div className="mb-4 grid grid-cols-2 gap-4 md:grid-cols-5">
                                    <div className="rounded-lg bg-gradient-to-r from-green-500/10 to-green-600/10 p-3 text-center">
                                        <div className="text-lg font-bold text-green-600 dark:text-green-400">{filteredStats.presentDays}</div>
                                        <div className="text-xs text-green-600/80 dark:text-green-400/80">Hadir</div>
                                    </div>
                                    <div className="rounded-lg bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 p-3 text-center">
                                        <div className="text-lg font-bold text-yellow-600 dark:text-yellow-400">{filteredStats.lateDays}</div>
                                        <div className="text-xs text-yellow-600/80 dark:text-yellow-400/80">Terlambat</div>
                                    </div>
                                    <div className="rounded-lg bg-gradient-to-r from-red-500/10 to-red-600/10 p-3 text-center">
                                        <div className="text-lg font-bold text-red-600 dark:text-red-400">{filteredStats.absentDays}</div>
                                        <div className="text-xs text-red-600/80 dark:text-red-400/80">Tidak Hadir</div>
                                    </div>
                                    <div className="rounded-lg bg-gradient-to-r from-purple-500/10 to-purple-600/10 p-3 text-center">
                                        <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                                            {overtimeData ? Object.values(overtimeData).reduce((sum: number, month: any) => sum + (month.total_hours || 0), 0) : 0}h
                                        </div>
                                        <div className="text-xs text-purple-600/80 dark:text-purple-400/80">Total Lembur</div>
                                    </div>
                                    <div className="rounded-lg bg-gradient-to-r from-blue-500/10 to-blue-600/10 p-3 text-center">
                                        <div className="text-lg font-bold text-blue-600 dark:text-blue-400">{filteredStats.attendanceRate}%</div>
                                        <div className="text-xs text-blue-600/80 dark:text-blue-400/80">Tingkat Hadir</div>
                                    </div>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Tanggal</th>
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Status</th>
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Check In</th>
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Check Out
                                                </th>
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Lembur</th>
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">Catatan</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                            {filteredHistory.map((record: any, index: number) => (
                                                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">{formatDate(record.date)}</td>
                                                    <td className="px-4 py-3">
                                                        <span
                                                            className={`inline-flex items-center space-x-1 rounded-full px-2 py-1 text-xs font-medium ${getStatusColor(record.status)}`}
                                                        >
                                                            {getStatusIcon(record.status)}
                                                            <span className="capitalize">{record.status}</span>
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                                                        {formatTime(record.check_in)}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                                                        {formatTime(record.check_out)}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                                                        {record.overtime_hours > 0 ? `${record.overtime_hours}h` : '-'}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">{record.notes || '-'}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {filteredHistory.length === 0 && (
                                    <div className="py-12 text-center">
                                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                                            <Calendar className="h-8 w-8 text-gray-400" />
                                        </div>
                                        <h4 className="mb-2 text-lg font-medium text-gray-900 dark:text-gray-100">Tidak Ada Data Kehadiran</h4>
                                        <p className="text-gray-500 dark:text-gray-400">Belum ada catatan kehadiran untuk karyawan ini.</p>
                                    </div>
                                )}

                                {/* Pagination Controls */}
                                {pagination && pagination.last_page > 1 && (
                                    <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4 dark:border-gray-700">
                                        <div className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                                            <span>
                                                Menampilkan {pagination.from || 1} sampai {pagination.to || pagination.per_page || 15} dari {pagination.total || 0} record
                                            </span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            {/* Previous Page */}
                                            <button
                                                onClick={() => {
                                                    const params: any = { page: (pagination.current_page || 1) - 1 };
                                                    if (dateRangeMode && startDate && endDate) {
                                                        params.start_date = startDate;
                                                        params.end_date = endDate;
                                                    } else {
                                                        if (selectedYear) params.year = selectedYear;
                                                        if (selectedMonth) params.month = selectedMonth;
                                                    }
                                                    // Only navigate if employee exists
                                                    if (employee?.id) {
                                                        router.get(
                                                            `/attendance/history/${employee.id}`,
                                                            params,
                                                            { preserveState: true, preserveScroll: true, replace: true },
                                                        );
                                                    }
                                                }}
                                                disabled={pagination.current_page === 1}
                                                className={`rounded-md px-3 py-2 text-sm font-medium ${
                                                    pagination.current_page === 1
                                                        ? 'cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-600'
                                                        : 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600'
                                                }`}
                                            >
                                                Sebelumnya
                                            </button>

                                            {/* Page Numbers */}
                                            <div className="flex items-center space-x-1">
                                                {Array.from({ length: Math.min(5, pagination.last_page || 1) }, (_, i) => {
                                                    let pageNum;
                                                    const currentPage = pagination.current_page || 1;
                                                    const lastPage = pagination.last_page || 1;
                                                    
                                                    if (lastPage <= 5) {
                                                        pageNum = i + 1;
                                                    } else if (currentPage <= 3) {
                                                        pageNum = i + 1;
                                                    } else if (currentPage >= lastPage - 2) {
                                                        pageNum = lastPage - 4 + i;
                                                    } else {
                                                        pageNum = currentPage - 2 + i;
                                                    }

                                                    return (
                                                        <button
                                                            key={pageNum}
                                                            onClick={() => {
                                                                const params: any = { page: pageNum };
                                                                if (dateRangeMode && startDate && endDate) {
                                                                    params.start_date = startDate;
                                                                    params.end_date = endDate;
                                                                } else {
                                                                    if (selectedYear) params.year = selectedYear;
                                                                    if (selectedMonth) params.month = selectedMonth;
                                                                }
                                                                // Only navigate if employee exists
                                                                if (employee?.id) {
                                                                    router.get(
                                                                        `/attendance/history/${employee.id}`,
                                                                        params,
                                                                        { preserveState: true, preserveScroll: true, replace: true },
                                                                    );
                                                                }
                                                            }}
                                                            className={`rounded-md px-3 py-2 text-sm font-medium ${
                                                                pageNum === currentPage
                                                                    ? 'bg-blue-600 text-white dark:bg-blue-500'
                                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                                                            }`}
                                                        >
                                                            {pageNum}
                                                        </button>
                                                    );
                                                })}
                                            </div>

                                            {/* Next Page */}
                                            <button
                                                onClick={() => {
                                                    const params: any = { page: (pagination.current_page || 1) + 1 };
                                                    if (dateRangeMode && startDate && endDate) {
                                                        params.start_date = startDate;
                                                        params.end_date = endDate;
                                                    } else {
                                                        if (selectedYear) params.year = selectedYear;
                                                        if (selectedMonth) params.month = selectedMonth;
                                                    }
                                                    // Only navigate if employee exists
                                                    if (employee?.id && pagination.current_page < (pagination.last_page || 1)) {
                                                        router.get(
                                                            `/attendance/history/${employee.id}`,
                                                            params,
                                                            { preserveState: true, preserveScroll: true, replace: true },
                                                        );
                                                    }
                                                }}
                                                disabled={pagination.current_page >= (pagination.last_page || 1)}
                                                className={`rounded-md px-3 py-2 text-sm font-medium ${
                                                    pagination.current_page >= (pagination.last_page || 1)
                                                        ? 'cursor-not-allowed bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-600'
                                                        : 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600'
                                                }`}
                                            >
                                                Selanjutnya
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}