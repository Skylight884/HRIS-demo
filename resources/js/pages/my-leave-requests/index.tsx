import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { AlertCircle, Award, Calendar, CalendarDays, CheckCircle, Clock, FileText, MapPin, Plus, TrendingUp, User, XCircle } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Cuti Saya', href: '/my-leave-requests' },
];

export default function MyLeaveRequestsIndex({ leaveRequests, employee }: any) {
    const getStatusBadge = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'approved':
                return (
                    <Badge className="flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm">
                        <CheckCircle className="h-3 w-3" />
                        Disetujui
                    </Badge>
                );
            case 'rejected':
                return (
                    <Badge className="flex items-center gap-1 bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-sm">
                        <XCircle className="h-3 w-3" />
                        Ditolak
                    </Badge>
                );
            case 'pending':
                return (
                    <Badge className="flex items-center gap-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-sm">
                        <Clock className="h-3 w-3" />
                        Menunggu
                    </Badge>
                );
            default:
                return (
                    <Badge className="flex items-center gap-1 bg-gradient-to-r from-gray-500 to-slate-500 text-white shadow-sm">
                        <AlertCircle className="h-3 w-3" />
                        {status || 'Unknown'}
                    </Badge>
                );
        }
    };

    const getLeaveTypeColor = (type: string) => {
        switch (type?.toLowerCase()) {
            case 'annual leave':
                return 'text-blue-600 bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200 shadow-sm';
            case 'sick leave':
                return 'text-red-600 bg-gradient-to-r from-red-50 to-red-100 border-red-200 shadow-sm';
            case 'personal leave':
                return 'text-purple-600 bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200 shadow-sm';
            case 'maternity leave':
                return 'text-pink-600 bg-gradient-to-r from-pink-50 to-pink-100 border-pink-200 shadow-sm';
            default:
                return 'text-gray-600 bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200 shadow-sm';
        }
    };

    const getLeaveTypeIcon = (type: string) => {
        switch (type?.toLowerCase()) {
            case 'annual leave':
                return <CalendarDays className="h-5 w-5 text-blue-600" />;
            case 'sick leave':
                return <AlertCircle className="h-5 w-5 text-red-600" />;
            case 'personal leave':
                return <User className="h-5 w-5 text-purple-600" />;
            case 'maternity leave':
                return <Award className="h-5 w-5 text-pink-600" />;
            default:
                return <Calendar className="h-5 w-5 text-gray-600" />;
        }
    };

    const calculateLeaveStats = () => {
        if (!leaveRequests) return { total: 0, approved: 0, pending: 0, rejected: 0 };

        return leaveRequests.reduce(
            (acc: any, request: any) => {
                acc.total++;
                const status = request.status?.toLowerCase();
                if (status === 'approved') acc.approved++;
                else if (status === 'pending') acc.pending++;
                else if (status === 'rejected') acc.rejected++;
                return acc;
            },
            { total: 0, approved: 0, pending: 0, rejected: 0 },
        );
    };

    const stats = calculateLeaveStats();

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Cuti Saya - HRIS Rumah Sakit Mata" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-xl">
                            <Calendar className="h-12 w-12" />
                        </div>
                        <h1 className="mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-5xl font-bold text-transparent">
                            Cuti Saya
                        </h1>
                        <p className="mx-auto max-w-2xl text-xl text-gray-600 dark:text-gray-300">
                            Kelola dan pantau permintaan cuti Anda dengan mudah dan transparan
                        </p>
                    </div>

                    {/* Statistics Cards */}
                    <div className="mb-8 grid gap-6 md:grid-cols-4">
                        <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm opacity-90">Total Permintaan</p>
                                        <p className="text-2xl font-bold">{stats.total}</p>
                                    </div>
                                    <div className="rounded-full bg-white/20 p-3">
                                        <FileText className="h-6 w-6" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-lg">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm opacity-90">Disetujui</p>
                                        <p className="text-2xl font-bold">{stats.approved}</p>
                                    </div>
                                    <div className="rounded-full bg-white/20 p-3">
                                        <CheckCircle className="h-6 w-6" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-yellow-500 to-orange-500 text-white shadow-lg">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm opacity-90">Menunggu</p>
                                        <p className="text-2xl font-bold">{stats.pending}</p>
                                    </div>
                                    <div className="rounded-full bg-white/20 p-3">
                                        <Clock className="h-6 w-6" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-red-500 to-pink-500 text-white shadow-lg">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm opacity-90">Ditolak</p>
                                        <p className="text-2xl font-bold">{stats.rejected}</p>
                                    </div>
                                    <div className="rounded-full bg-white/20 p-3">
                                        <XCircle className="h-6 w-6" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Employee Info Card */}
                    <Card className="mb-8 overflow-hidden rounded-2xl border-0 bg-gradient-to-r from-white to-blue-50 shadow-xl dark:from-slate-800 dark:to-slate-700">
                        <CardHeader className="bg-gradient-to-r from-blue-500 to-green-500 text-white">
                            <CardTitle className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                                    <User className="h-5 w-5" />
                                </div>
                                Informasi Karyawan
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="grid gap-6 md:grid-cols-4">
                                <div className="text-center">
                                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/20">
                                        <User className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Nama</p>
                                    <p className="text-lg font-semibold text-gray-800 dark:text-white">{employee?.name || 'N/A'}</p>
                                </div>
                                <div className="text-center">
                                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20">
                                        <MapPin className="h-6 w-6 text-green-600 dark:text-green-400" />
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Departemen</p>
                                    <p className="text-lg font-semibold text-gray-800 dark:text-white">{employee?.department || 'N/A'}</p>
                                </div>
                                <div className="text-center">
                                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/20">
                                        <Award className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Jabatan</p>
                                    <p className="text-lg font-semibold text-gray-800 dark:text-white">{employee?.position || 'N/A'}</p>
                                </div>
                                <div className="text-center">
                                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/20">
                                        <TrendingUp className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                                    <p className="text-lg font-semibold text-gray-800 dark:text-white">{employee?.employment_status || 'N/A'}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Actions */}
                    <div className="mb-8 flex justify-center">
                        <Link
                            href="/my-leave-requests/create"
                            className="group hover:shadow-3xl relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-blue-500 to-green-500 px-10 py-4 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-green-600"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
                            <Plus className="mr-3 h-6 w-6" />
                            Ajukan Cuti Baru
                        </Link>
                    </div>

                    {/* Leave Requests List */}
                    <div className="space-y-6">
                        {leaveRequests && leaveRequests.length > 0 ? (
                            leaveRequests.map((request: any) => (
                                <Card
                                    key={request.id}
                                    className="group overflow-hidden rounded-2xl border-0 bg-gradient-to-r from-white to-gray-50 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl dark:from-slate-800 dark:to-slate-700"
                                >
                                    <CardContent className="p-8">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1 space-y-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-100 to-green-100 shadow-lg dark:from-blue-900/20 dark:to-green-900/20">
                                                        {getLeaveTypeIcon(request.type)}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                                                            {request.type || 'Leave Request'}
                                                        </h3>
                                                        <p className="text-gray-600 dark:text-gray-300">{request.reason || 'No reason provided'}</p>
                                                    </div>
                                                </div>

                                                <div className="grid gap-6 md:grid-cols-3">
                                                    <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4 dark:bg-blue-900/20">
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/40">
                                                            <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm text-gray-600 dark:text-gray-400">Tanggal Mulai</p>
                                                            <p className="font-semibold text-gray-800 dark:text-white">
                                                                {new Date(request.start_date).toLocaleDateString('id-ID', {
                                                                    weekday: 'long',
                                                                    year: 'numeric',
                                                                    month: 'long',
                                                                    day: 'numeric',
                                                                })}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4 dark:bg-green-900/20">
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40">
                                                            <Calendar className="h-5 w-5 text-green-600 dark:text-green-400" />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm text-gray-600 dark:text-gray-400">Tanggal Selesai</p>
                                                            <p className="font-semibold text-gray-800 dark:text-white">
                                                                {new Date(request.end_date).toLocaleDateString('id-ID', {
                                                                    weekday: 'long',
                                                                    year: 'numeric',
                                                                    month: 'long',
                                                                    day: 'numeric',
                                                                })}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-3 rounded-xl bg-purple-50 p-4 dark:bg-purple-900/20">
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/40">
                                                            <Clock className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm text-gray-600 dark:text-gray-400">Durasi</p>
                                                            <p className="font-semibold text-gray-800 dark:text-white">
                                                                {request.days || 'N/A'} hari
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="ml-8 flex flex-col items-end gap-4">
                                                {getStatusBadge(request.status)}
                                                <Badge className={`${getLeaveTypeColor(request.type)} px-4 py-2 text-sm font-medium`}>
                                                    {request.type || 'Leave'}
                                                </Badge>
                                                <div className="text-right">
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">Diajukan pada</p>
                                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                        {new Date(request.created_at).toLocaleDateString('id-ID', {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            year: 'numeric',
                                                        })}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        ) : (
                            <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-r from-white to-gray-50 shadow-xl dark:from-slate-800 dark:to-slate-700">
                                <CardContent className="p-16 text-center">
                                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-blue-100 to-green-100 dark:from-blue-900/20 dark:to-green-900/20">
                                        <Calendar className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <h3 className="mb-3 text-2xl font-bold text-gray-800 dark:text-white">Belum ada permintaan cuti</h3>
                                    <p className="mx-auto max-w-md text-gray-600 dark:text-gray-300">
                                        Anda belum mengajukan permintaan cuti. Mulai dengan mengklik tombol "Ajukan Cuti Baru" di atas untuk membuat
                                        permintaan pertama Anda.
                                    </p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}




