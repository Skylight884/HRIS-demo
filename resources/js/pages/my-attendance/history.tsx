import React, { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Calendar, CheckCircle, Clock, XCircle, ArrowLeft } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Absensi Saya',
        href: '/my-attendance',
    },
    {
        title: 'Riwayat Absensi',
        href: '/my-attendance/history',
    },
];

export default function MyAttendanceHistory({
    employee,
    attendance,
    statistics,
}: any) {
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

    // Get attendance records
    const attendanceRecords = attendance?.data ?? attendance ?? [];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Riwayat Absensi Saya - HRIS Rumah Sakit Mata" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-[#1a2a3a] dark:to-[#2a3a4a]">
                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Riwayat Absensi Saya</h1>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Lihat riwayat kehadiran dan catatan absensi Anda
                                </p>
                            </div>
                            <Button
                                onClick={() => (window.location.href = '/my-attendance')}
                                className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-lg hover:from-blue-700 hover:to-green-700"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                <span>Kembali ke Absensi</span>
                            </Button>
                        </div>
                    </div>

                    {/* Employee Profile Card */}
                    {employee && (
                        <div className="mb-8">
                            <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                                <div className="relative p-6">
                                    <div className="flex items-center space-x-6">
                                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-green-500 text-2xl font-bold text-white shadow-lg">
                                            {employee.name?.charAt(0).toUpperCase() || 'U'}
                                        </div>
                                        <div className="flex-1">
                                            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{employee.name || 'Nama Karyawan'}</h2>
                                            <p className="text-lg text-gray-600 dark:text-gray-400">{employee.department || 'Tidak ada departemen'}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-500">
                                                ID: #{employee.id || 'N/A'}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-3xl font-bold text-green-600 dark:text-green-400">{statistics?.performance || 0}%</div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Tingkat Kehadiran</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Statistics Overview */}
                    <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {/* Total Days Card */}
                        <div className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-green-500/10"></div>
                            <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-blue-500/10"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Hari</p>
                                    <p className="text-3xl font-bold text-gray-800 dark:text-white">
                                        {statistics?.totalWorkingDays || 0}
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">Hari kerja</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <Calendar className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        {/* Present Days Card */}
                        <div className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-blue-500/10"></div>
                            <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-green-500/10"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Hadir</p>
                                    <p className="text-3xl font-bold text-gray-800 dark:text-white">
                                        {statistics?.monthlyAttendance || 0}
                                    </p>
                                    <p className="text-xs text-blue-600 dark:text-blue-400">Hari tepat waktu</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <CheckCircle className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        {/* Average Hours Card */}
                        <div className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-blue-500/10"></div>
                            <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-green-500/10"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Rata-rata Jam</p>
                                    <p className="text-3xl font-bold text-gray-800 dark:text-white">
                                        {statistics?.averageHours || 0}
                                    </p>
                                    <p className="text-xs text-blue-600 dark:text-blue-400">Jam per hari</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Clock className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        {/* Remaining Leave Card */}
                        <div className="group relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-blue-500/10"></div>
                            <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-green-500/10"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Cuti Tersisa</p>
                                    <p className="text-3xl font-bold text-gray-800 dark:text-white">
                                        {statistics?.remainingLeave || 0}
                                    </p>
                                    <p className="text-xs text-blue-600 dark:text-blue-400">Hari tersisa</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Calendar className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Attendance Records Table - Inside Riwayat Absensi Section */}
                    <div className="mb-8">
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="p-6">
                                <div className="mb-6 flex items-center space-x-2">
                                    <Calendar className="h-5 w-5 text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Riwayat Kehadiran Detail</h3>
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
                                            {attendanceRecords && attendanceRecords.length > 0 ? (
                                                attendanceRecords.map((record: any, index: number) => (
                                                    <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                                        <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">{record.date ? formatDate(record.date) : '-'}</td>
                                                        <td className="px-4 py-3">
                                                            <span
                                                                className={`inline-flex items-center space-x-1 rounded-full px-2 py-1 text-xs font-medium ${getStatusColor(record.status)}`}
                                                            >
                                                                {getStatusIcon(record.status)}
                                                                <span className="capitalize">{record.status || '-'}</span>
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
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={6} className="px-4 py-12 text-center">
                                                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                                                            <Calendar className="h-8 w-8 text-gray-400" />
                                                        </div>
                                                        <h4 className="mb-2 text-lg font-medium text-gray-900 dark:text-gray-100">Tidak Ada Data Kehadiran</h4>
                                                        <p className="text-gray-500 dark:text-gray-400">Belum ada catatan kehadiran untuk Anda.</p>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}