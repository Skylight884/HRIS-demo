import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { AlertCircle, Calendar, CheckCircle, Clock, Download, Filter, MapPin, Plane, Plus, Search, XCircle } from 'lucide-react';
import { useState } from 'react';

interface BusinessTrip {
    id: number;
    destination: string;
    purpose: string;
    start_date: string;
    end_date: string;
    status: 'pending' | 'approved' | 'rejected';
    total_cost: number;
    submitted_at: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Perjalanan Dinas Saya', href: '/my-business-trips' },
];

export default function MyBusinessTrips() {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    // Mock data for user's business trips
    const businessTrips: BusinessTrip[] = [
        {
            id: 1,
            destination: 'Jakarta',
            purpose: 'Client Meeting - PT Maju Bersama',
            start_date: '2025-02-15',
            end_date: '2025-02-17',
            status: 'approved',
            total_cost: 2500000,
            submitted_at: '2025-01-20',
        },
        {
            id: 2,
            destination: 'Bandung',
            purpose: 'Training - Advanced Software Development',
            start_date: '2025-03-10',
            end_date: '2025-03-12',
            status: 'pending',
            total_cost: 1800000,
            submitted_at: '2025-01-25',
        },
        {
            id: 3,
            destination: 'Surabaya',
            purpose: 'Conference - Digital Transformation Summit',
            start_date: '2025-04-05',
            end_date: '2025-04-07',
            status: 'rejected',
            total_cost: 3200000,
            submitted_at: '2025-01-30',
        },
        {
            id: 4,
            destination: 'Yogyakarta',
            purpose: 'Site Visit - New Branch Office',
            start_date: '2025-05-20',
            end_date: '2025-05-22',
            status: 'approved',
            total_cost: 2100000,
            submitted_at: '2025-02-01',
        },
    ];

    const filteredTrips = businessTrips.filter((trip) => {
        const matchesSearch =
            trip.destination.toLowerCase().includes(searchTerm.toLowerCase()) || trip.purpose.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || trip.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'rejected':
                return 'bg-red-100 text-red-800 border-red-200';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'approved':
                return <CheckCircle className="h-4 w-4" />;
            case 'rejected':
                return <XCircle className="h-4 w-4" />;
            case 'pending':
                return <AlertCircle className="h-4 w-4" />;
            default:
                return <Clock className="h-4 w-4" />;
        }
    };

    const formatRupiah = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    };

    const stats = {
        total: businessTrips.length,
        approved: businessTrips.filter((trip) => trip.status === 'approved').length,
        pending: businessTrips.filter((trip) => trip.status === 'pending').length,
        rejected: businessTrips.filter((trip) => trip.status === 'rejected').length,
        totalCost: businessTrips.filter((trip) => trip.status === 'approved').reduce((sum, trip) => sum + trip.total_cost, 0),
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Perjalanan Dinas Saya" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
                {/* Header */}
                <div className="border-b border-gray-200 bg-white shadow-sm">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Plane className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">Perjalanan Dinas Saya</h1>
                                    <p className="text-gray-600">Kelola dan pantau pengajuan perjalanan dinas Anda</p>
                                </div>
                            </div>
                            <div className="flex space-x-3">
                                <Link
                                    href="/my-business-trips/create"
                                    className="inline-flex items-center rounded-lg border border-transparent bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2 text-sm font-medium text-white shadow-md transition-all duration-200 hover:from-blue-700 hover:to-green-700 hover:shadow-lg focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                                >
                                    <Plus className="mr-2 h-4 w-4" />
                                    Ajukan Perjalanan Dinas
                                </Link>
                                <button className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none">
                                    <Download className="mr-2 h-4 w-4" />
                                    Download Laporan
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                    {/* Statistics Cards */}
                    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                                    <Plane className="h-5 w-5 text-blue-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Total Pengajuan</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                                    <CheckCircle className="h-5 w-5 text-green-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Disetujui</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.approved}</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100">
                                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Menunggu</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">
                                    <XCircle className="h-5 w-5 text-red-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Ditolak</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.rejected}</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
                                    <span className="text-lg font-bold text-emerald-600">Rp</span>
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Total Biaya</p>
                                    <p className="text-lg font-bold text-gray-900">{formatRupiah(stats.totalCost)}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Search and Filter */}
                    <div className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <div className="flex flex-col gap-4 sm:flex-row">
                            <div className="flex-1">
                                <div className="relative">
                                    <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Cari berdasarkan destinasi atau tujuan..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full rounded-lg border border-gray-300 py-2 pr-4 pl-10 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="rounded-lg border border-gray-300 px-4 py-2 transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="all">Semua Status</option>
                                    <option value="pending">Menunggu</option>
                                    <option value="approved">Disetujui</option>
                                    <option value="rejected">Ditolak</option>
                                </select>
                                <button className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none">
                                    <Filter className="mr-2 h-4 w-4" />
                                    Filter
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Business Trips List */}
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-200 px-6 py-4">
                            <h3 className="text-lg font-semibold text-gray-900">Daftar Perjalanan Dinas</h3>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {filteredTrips.length > 0 ? (
                                filteredTrips.map((trip) => (
                                    <div key={trip.id} className="p-6 transition-colors hover:bg-gray-50">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="mb-2 flex items-center space-x-3">
                                                    <MapPin className="h-4 w-4 text-gray-400" />
                                                    <h4 className="text-lg font-medium text-gray-900">{trip.destination}</h4>
                                                    <span
                                                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusColor(trip.status)}`}
                                                    >
                                                        {getStatusIcon(trip.status)}
                                                        <span className="ml-1 capitalize">
                                                            {trip.status === 'pending'
                                                                ? 'Menunggu'
                                                                : trip.status === 'approved'
                                                                  ? 'Disetujui'
                                                                  : 'Ditolak'}
                                                        </span>
                                                    </span>
                                                </div>
                                                <p className="mb-3 text-gray-600">{trip.purpose}</p>
                                                <div className="grid grid-cols-1 gap-4 text-sm text-gray-500 md:grid-cols-3">
                                                    <div className="flex items-center">
                                                        <Calendar className="mr-2 h-4 w-4" />
                                                        <span>
                                                            {formatDate(trip.start_date)} - {formatDate(trip.end_date)}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <span className="font-medium text-gray-900">{formatRupiah(trip.total_cost)}</span>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <Clock className="mr-2 h-4 w-4" />
                                                        <span>Diajukan: {formatDate(trip.submitted_at)}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="ml-4 flex space-x-2">
                                                <Link
                                                    href={`/my-business-trips/${trip.id}`}
                                                    className="rounded-md px-3 py-1 text-sm text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-800"
                                                >
                                                    Lihat Detail
                                                </Link>
                                                {trip.status === 'pending' && (
                                                    <button className="rounded-md px-3 py-1 text-sm text-red-600 transition-colors hover:bg-red-50 hover:text-red-800">
                                                        Batalkan
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-12 text-center">
                                    <Plane className="mx-auto mb-4 h-12 w-12 text-gray-400" />
                                    <h3 className="mb-2 text-lg font-medium text-gray-900">Tidak ada perjalanan dinas</h3>
                                    <p className="mb-4 text-gray-500">
                                        {searchTerm || statusFilter !== 'all'
                                            ? 'Tidak ada perjalanan dinas yang sesuai dengan filter Anda.'
                                            : 'Anda belum mengajukan perjalanan dinas apapun.'}
                                    </p>
                                    {!searchTerm && statusFilter === 'all' && (
                                        <Link
                                            href="/my-business-trips/create"
                                            className="inline-flex items-center rounded-lg border border-transparent bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:from-blue-700 hover:to-green-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                                        >
                                            <Plus className="mr-2 h-4 w-4" />
                                            Ajukan Perjalanan Dinas Pertama
                                        </Link>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
