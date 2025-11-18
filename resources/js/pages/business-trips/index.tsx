import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { CheckCircle, Clock, DollarSign, Download, MapPin, MoreHorizontal, Plane, Plus, User, Search, Calendar, Briefcase } from 'lucide-react';
import { useState } from 'react';
import { router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Business Trips',
        href: '/business-trips',
    },
];

interface BusinessTrip {
    id: number;
    employee: {
        id: number;
        name: string;
        department: string;
        position: string;
    };
    destination: string;
    purpose: string;
    start_date: string;
    end_date: string;
    estimated_cost: number;
    transportation_type: string;
    accommodation_type: string;
    status: string;
    created_at: string;
    itinerary: string | null;
}

interface BusinessTripProps {
    totalRequests: number;
    pendingRequests: number;
    approvedRequests: number;
    totalBudget: string;
    isAdmin: boolean;
    department: string | null;
    departmentStats?: {
        recentTrips: Array<{
            employee: string;
            destination: string;
            purpose: string;
            status: string;
        }>;
    };
    businessTrips?: {
        data: BusinessTrip[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
        current_page: number;
        last_page: number;
        from: number | null;
        to: number | null;
        total: number;
    };
    tripsByDepartment?: Record<string, BusinessTrip[]>;
}

export default function BusinessTrips({
    totalRequests,
    pendingRequests,
    approvedRequests,
    totalBudget,
    isAdmin,
    department,
    departmentStats,
    businessTrips,
    tripsByDepartment,
}: BusinessTripProps) {
    const [searchTerm, setSearchTerm] = useState('');

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'approved':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'rejected':
                return 'bg-red-100 text-red-800 border-red-200';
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
                return <MoreHorizontal className="h-4 w-4" />;
            default:
                return <Clock className="h-4 w-4" />;
        }
    };

    const getTransportationIcon = (type: string) => {
        switch (type) {
            case 'flight':
                return <Plane className="h-4 w-4" />;
            case 'train':
                return <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>;
            case 'bus':
                return <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>;
            case 'car':
                return <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>;
            default:
                return <Briefcase className="h-4 w-4" />;
        }
    };

    const filteredTrips = businessTrips?.data.filter(trip => 
        trip.employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.purpose.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.employee.department.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Perjalanan Dinas - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Enhanced Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Plane className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Perjalanan Dinas</h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        {isAdmin
                                            ? 'Kelola pengajuan, approval, dan tracking perjalanan dinas'
                                            : department
                                              ? `Data perjalanan dinas untuk departemen ${department}`
                                              : 'Data perjalanan dinas Anda'}
                                    </p>
                                </div>
                            </div>
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-green-400 to-blue-400">
                                <div className="h-2 w-2 animate-pulse rounded-full bg-white"></div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Statistics Cards */}
                    <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                        {isAdmin ? 'Total Requests' : 'Total Perjalanan'}
                                    </p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{totalRequests}</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">
                                        {isAdmin ? '+12% from last month' : 'Departemen ini'}
                                    </p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Plane className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-orange-50/50 to-yellow-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-orange-800/20 dark:to-yellow-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-orange-500/5 via-yellow-500/5 to-red-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                                    <p className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{pendingRequests}</span>
                                    </p>
                                    <p className="text-xs text-orange-600 dark:text-orange-400">Awaiting approval</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 shadow-lg">
                                    <Clock className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Approved</p>
                                    <p className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{approvedRequests}</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">
                                        {isAdmin ? '75.3% approval rate' : `${Math.round((approvedRequests / totalRequests) * 100)}% approval rate`}
                                    </p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <CheckCircle className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-purple-50/50 to-pink-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-purple-800/20 dark:to-pink-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-indigo-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Budget</p>
                                    <p className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{totalBudget}</span>
                                    </p>
                                    <p className="text-xs text-purple-600 dark:text-purple-400">{isAdmin ? 'This quarter' : 'Departemen ini'}</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                    <DollarSign className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Department-Specific Recent Trips */}
                    {!isAdmin && departmentStats && (
                        <div className="mb-8">
                            <div className="mb-6">
                                <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Recent Trips - {department}</h2>
                                <p className="text-gray-600 dark:text-gray-400">Latest business trip requests from your department</p>
                            </div>

                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {departmentStats.recentTrips.map((trip, index) => (
                                    <div
                                        key={index}
                                        className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-xl backdrop-blur transition-all duration-300 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/90"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5 opacity-0 transition-opacity group-hover:opacity-100"></div>
                                        <div className="relative">
                                            <div className="mb-4 flex items-center justify-between">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-green-500 text-white">
                                                    <User className="h-5 w-5" />
                                                </div>
                                                <div
                                                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${getStatusColor(trip.status)}`}
                                                >
                                                    {getStatusIcon(trip.status)}
                                                    <span className="capitalize">{trip.status}</span>
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                                                        <User className="h-4 w-4" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">Employee</p>
                                                        <p className="font-medium text-gray-900 dark:text-white">{trip.employee}</p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400">
                                                        <MapPin className="h-4 w-4" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">Destination</p>
                                                        <p className="font-medium text-gray-900 dark:text-white">{trip.destination}</p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
                                                        <Plane className="h-4 w-4" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">Purpose</p>
                                                        <p className="font-medium text-gray-900 dark:text-white">{trip.purpose}</p>
                                                    </div>
                                                </div>

                                                {/* View Detail Button */}
                                                <div className="pt-3">
                                                    <Link
                                                        href={`/business-trips/${index + 1}`}
                                                        className="inline-flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-gray-50 hover:text-gray-900 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                                    >
                                                        Lihat Detail
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Business Trips History for Admin - Organized by Department */}
                    {isAdmin && tripsByDepartment && (
                        <div className="mb-8">
                            <div className="mb-6">
                                <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Business Trips History by Department</h2>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Complete history of all business trip requests organized by department
                                </p>
                            </div>

                            {/* Search and Filters */}
                            <div className="mb-6">
                                <div className="relative max-w-md">
                                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                        <Search className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type="text"
                                        className="block w-full rounded-lg border border-gray-300 bg-white p-2.5 pl-10 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
                                        placeholder="Search by employee, department, destination, or purpose..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Department Tabs */}
                            <div className="mb-6 overflow-x-auto">
                                <div className="flex space-x-2 pb-2">
                                    {Object.keys(tripsByDepartment).map((department) => (
                                        <div 
                                            key={department}
                                            className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium whitespace-nowrap dark:bg-blue-900/30 dark:text-blue-300"
                                        >
                                            {department} ({tripsByDepartment[department].length})
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Business Trips by Department */}
                            {Object.entries(tripsByDepartment).map(([department, trips]) => {
                                // Filter trips based on search term
                                const filteredDepartmentTrips = trips.filter(trip => 
                                    trip.employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                    trip.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                    trip.purpose.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                    trip.employee.department.toLowerCase().includes(searchTerm.toLowerCase())
                                );
                                
                                // Only show department section if there are matching trips
                                if (filteredDepartmentTrips.length === 0 && searchTerm) return null;
                                
                                return (
                                    <div key={department} className="mb-8">
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                                            <Briefcase className="h-5 w-5 mr-2 text-blue-500" />
                                            {department} 
                                            <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">
                                                ({filteredDepartmentTrips.length} trips)
                                            </span>
                                        </h3>
                                        
                                        <div className="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
                                            <div className="overflow-x-auto">
                                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                                    <thead className="bg-gray-50 dark:bg-gray-700">
                                                        <tr>
                                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
                                                                Employee
                                                            </th>
                                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
                                                                Destination & Purpose
                                                            </th>
                                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
                                                                Dates
                                                            </th>
                                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
                                                                Cost & Transport
                                                            </th>
                                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
                                                                Status
                                                            </th>
                                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-300">
                                                                Actions
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="bg-white divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
                                                        {filteredDepartmentTrips.length > 0 ? (
                                                            filteredDepartmentTrips.map((trip) => (
                                                                <tr key={trip.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                                        <div className="flex items-center">
                                                                            <div className="flex-shrink-0 h-10 w-10">
                                                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                                                                                    <User className="h-5 w-5" />
                                                                                </div>
                                                                            </div>
                                                                            <div className="ml-4">
                                                                                <div className="text-sm font-medium text-gray-900 dark:text-white">{trip.employee.name}</div>
                                                                                <div className="text-sm text-gray-500 dark:text-gray-400">{trip.employee.position}</div>
                                                                            </div>
                                                                        </div>
                                                                    </td>
                                                                    <td className="px-6 py-4">
                                                                        <div className="text-sm font-medium text-gray-900 dark:text-white">{trip.destination}</div>
                                                                        <div className="text-sm text-gray-500 dark:text-gray-400 max-w-xs truncate">{trip.purpose}</div>
                                                                        {trip.itinerary && (
                                                                            <div className="text-xs text-gray-400 dark:text-gray-500 mt-1 max-w-xs truncate">
                                                                                {trip.itinerary}
                                                                            </div>
                                                                        )}
                                                                    </td>
                                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                                        <div className="flex items-center">
                                                                            <Calendar className="h-4 w-4 mr-1" />
                                                                            <div>{new Date(trip.start_date).toLocaleDateString()}</div>
                                                                        </div>
                                                                        <div className="flex items-center">
                                                                            <Calendar className="h-4 w-4 mr-1" />
                                                                            <div>{new Date(trip.end_date).toLocaleDateString()}</div>
                                                                        </div>
                                                                    </td>
                                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                                                        <div className="flex items-center">
                                                                            <DollarSign className="h-4 w-4 text-gray-500 mr-1 dark:text-gray-400" />
                                                                            {trip.estimated_cost.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                                                                        </div>
                                                                        <div className="flex items-center mt-1">
                                                                            {getTransportationIcon(trip.transportation_type)}
                                                                            <span className="ml-1 capitalize">{trip.transportation_type.replace('_', ' ')}</span>
                                                                        </div>
                                                                    </td>
                                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                                        <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusColor(trip.status)}`}>
                                                                            {getStatusIcon(trip.status)}
                                                                            <span className="capitalize">{trip.status}</span>
                                                                        </span>
                                                                    </td>
                                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                                        <Link
                                                                            href={`/business-trips/${trip.id}`}
                                                                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                                                                        >
                                                                            View Details
                                                                        </Link>
                                                                    </td>
                                                                </tr>
                                                            ))
                                                        ) : (
                                                            <tr>
                                                                <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
                                                                    <div className="flex flex-col items-center justify-center py-4">
                                                                        <Plane className="h-8 w-8 text-gray-400 mb-2" />
                                                                        <p>No business trips found for this department</p>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4">
                        <Link
                            href="/business-trips/create"
                            className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-500 to-green-500 px-6 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
                            <div className="relative flex items-center gap-2">
                                <Plus className="h-4 w-4" />
                                New Business Trip Request
                            </div>
                        </Link>

                        <button className="group relative overflow-hidden rounded-xl border border-gray-300 bg-white px-6 py-3 text-gray-700 shadow-sm transition-all duration-300 hover:scale-105 hover:bg-gray-50 hover:shadow-md dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300">
                            <div className="flex items-center gap-2">
                                <Download className="h-4 w-4" />
                                Download Report
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}