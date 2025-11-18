import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
    Calendar,
    MapPin,
    Plane,
    Plus,
    Clock,
    CheckCircle,
    XCircle,
    MoreHorizontal
} from 'lucide-react';

interface BusinessTrip {
    id: number;
    destination: string;
    purpose: string;
    start_date: string;
    end_date: string;
    estimated_cost: number;
    transportation_type: string;
    accommodation_type: string;
    status: string;
    created_at: string;
}

interface Props {
    trips: BusinessTrip[];
    employee: {
        id: number;
        name: string;
        email: string;
        department: string;
        position: string;
    } | null;
    message: string | null;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Business Trips', href: '/business-trips' },
    { title: 'My Trips', href: '#' },
];

export default function MyBusinessTrips({ trips, employee, message }: Props) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'rejected':
                return 'bg-red-100 text-red-800 border-red-200';
            case 'completed':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'approved':
                return <CheckCircle className="h-4 w-4" />;
            case 'pending':
                return <Clock className="h-4 w-4" />;
            case 'rejected':
                return <XCircle className="h-4 w-4" />;
            case 'completed':
                return <CheckCircle className="h-4 w-4" />;
            default:
                return <MoreHorizontal className="h-4 w-4" />;
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Business Trips - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Plane className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Business Trips</h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        View and manage your business trip requests
                                    </p>
                                </div>
                            </div>
                            
                            <Link
                                href="/my-business-trips/create"
                                className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-500 to-green-500 px-6 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
                                <div className="relative flex items-center gap-2">
                                    <Plus className="h-4 w-4" />
                                    New Business Trip Request
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Employee Info Card */}
                    {employee && (
                        <div className="mb-8 rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Employee Information</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Name</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">{employee.name}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">{employee.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Department</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">{employee.department}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Position</p>
                                    <p className="font-semibold text-gray-900 dark:text-white">{employee.position}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* No Trips Message */}
                    {message && (
                        <div className="mb-8 rounded-2xl border border-white/40 bg-white/80 p-8 text-center shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                                <Plane className="h-8 w-8" />
                            </div>
                            <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">No Business Trip History</h3>
                            <p className="mb-6 text-gray-600 dark:text-gray-400">
                                {message}
                            </p>
                            <Link
                                href="/my-business-trips/create"
                                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 px-6 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                <Plus className="h-4 w-4" />
                                Create Your First Business Trip Request
                            </Link>
                        </div>
                    )}

                    {/* Trips List */}
                    {!message && trips.length > 0 && (
                        <div className="mb-8">
                            <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">My Business Trip Requests</h2>
                            
                            <div className="grid gap-6">
                                {trips.map((trip) => (
                                    <div
                                        key={trip.id}
                                        className="group relative overflow-hidden rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800/70"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5 opacity-0 transition-opacity group-hover:opacity-100"></div>
                                        
                                        <div className="relative">
                                            {/* Trip Header */}
                                            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-green-500 text-white">
                                                        <MapPin className="h-5 w-5" />
                                                    </div>
                                                    <div>
                                                        <h3 className="font-semibold text-gray-900 dark:text-white">{trip.destination}</h3>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">{trip.purpose}</p>
                                                    </div>
                                                </div>
                                                
                                                <div
                                                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${getStatusColor(trip.status)}`}
                                                >
                                                    {getStatusIcon(trip.status)}
                                                    <span className="capitalize">{trip.status}</span>
                                                </div>
                                            </div>
                                            
                                            {/* Trip Details */}
                                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                                                        <Calendar className="h-5 w-5" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">Date</p>
                                                        <p className="font-medium text-gray-900 dark:text-white">
                                                            {formatDate(trip.start_date)} - {formatDate(trip.end_date)}
                                                        </p>
                                                    </div>
                                                </div>
                                                
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400">
                                                        <Plane className="h-5 w-5" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">Transportation</p>
                                                        <p className="font-medium text-gray-900 dark:text-white capitalize">
                                                            {trip.transportation_type.replace('_', ' ')}
                                                        </p>
                                                    </div>
                                                </div>
                                                
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
                                                        <div className="h-5 w-5">$</div>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">Estimated Cost</p>
                                                        <p className="font-medium text-gray-900 dark:text-white">
                                                            {formatCurrency(trip.estimated_cost)}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            {/* Action Button */}
                                            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                                                <Link
                                                    href={`/my-business-trips/${trip.id}`}
                                                    className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-gray-50 hover:text-gray-900 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                                >
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}