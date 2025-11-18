import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Calendar, CheckCircle, Clock, Download, FileText, Filter as FilterIcon, MoreHorizontal, Plus, Search, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Leave & Permissions',
        href: '/leave-requests',
    },
];

// Define types for our data
type LeaveRequest = {
    id: number;
    employee: string;
    department: string;
    type: string;
    startDate: string;
    endDate: string;
    days: number;
    status: 'Approved' | 'Pending' | 'Rejected';
    dateRequested: string;
};

export default function LeaveRequests() {
    // Mock data for supervisor view
    const mockLeaveRequests: LeaveRequest[] = [
        {
            id: 1,
            employee: 'Dr. Sarah Wilson',
            department: 'Medical',
            type: 'Annual Leave',
            startDate: '2024-01-15',
            endDate: '2024-01-20',
            days: 6,
            status: 'Approved',
            dateRequested: '2023-12-20',
        },
        {
            id: 2,
            employee: 'Nurse John Doe',
            department: 'Nursing',
            type: 'Sick Leave',
            startDate: '2024-01-18',
            endDate: '2024-01-19',
            days: 2,
            status: 'Pending',
            dateRequested: '2024-01-17',
        },
        {
            id: 3,
            employee: 'Dr. Lisa Brown',
            department: 'Medical',
            type: 'Personal Leave',
            startDate: '2024-01-25',
            endDate: '2024-01-26',
            days: 2,
            status: 'Rejected',
            dateRequested: '2024-01-20',
        },
        {
            id: 4,
            employee: 'Dr. Mike Johnson',
            department: 'Medical',
            type: 'Maternity Leave',
            startDate: '2024-02-01',
            endDate: '2024-04-01',
            days: 60,
            status: 'Approved',
            dateRequested: '2023-12-15',
        },
        {
            id: 5,
            employee: 'Nurse Sarah Wilson',
            department: 'Nursing',
            type: 'Emergency Leave',
            startDate: '2024-01-22',
            endDate: '2024-01-22',
            days: 1,
            status: 'Pending',
            dateRequested: '2024-01-21',
        },
        {
            id: 6,
            employee: 'Dr. John Doe',
            department: 'Medical',
            type: 'Study Leave',
            startDate: '2024-03-01',
            endDate: '2024-03-15',
            days: 15,
            status: 'Approved',
            dateRequested: '2024-01-10',
        },
    ];

    // Mock statistics data
    const stats = {
        total: 156,
        approved: 134,
        pending: 18,
        rejected: 4,
    };

    // State for filters
    const [searchQuery, setSearchQuery] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [leaveTypeFilter, setLeaveTypeFilter] = useState('All');

    // Filtered data based on filters
    const filteredRequests = useMemo(() => {
        return mockLeaveRequests.filter(request => {
            // Search filter
            if (searchQuery && 
                !request.employee.toLowerCase().includes(searchQuery.toLowerCase()) &&
                !request.type.toLowerCase().includes(searchQuery.toLowerCase())) {
                return false;
            }

            // Department filter
            if (departmentFilter !== 'All' && request.department !== departmentFilter) {
                return false;
            }

            // Status filter
            if (statusFilter !== 'All' && request.status !== statusFilter) {
                return false;
            }

            // Leave type filter
            if (leaveTypeFilter !== 'All' && request.type !== leaveTypeFilter) {
                return false;
            }

            return true;
        });
    }, [searchQuery, departmentFilter, statusFilter, leaveTypeFilter]);

    // Get unique departments and leave types for filter options
    const departments = ['All', ...Array.from(new Set(mockLeaveRequests.map(r => r.department)))];
    const leaveTypes = ['All', ...Array.from(new Set(mockLeaveRequests.map(r => r.type)))];

    // Status badge component with consistent color coding
    const StatusBadge = ({ status }: { status: string }) => {
        switch (status) {
            case 'Approved':
                return (
                    <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800">
                        <CheckCircle className="mr-1 h-3 w-3" />
                        {status}
                    </span>
                );
            case 'Pending':
                return (
                    <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                        <Clock className="mr-1 h-3 w-3" />
                        {status}
                    </span>
                );
            case 'Rejected':
                return (
                    <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-800">
                        <XCircle className="mr-1 h-3 w-3" />
                        {status}
                    </span>
                );
            default:
                return (
                    <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-800">
                        {status}
                    </span>
                );
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Cuti & Izin - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-[#1a2a3a] dark:to-[#2a3a4a]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Enhanced Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Calendar className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Leave & Permissions</h1>
                                    <p className="text-gray-600 dark:text-gray-400">Manage employee leave requests and approvals</p>
                                </div>
                            </div>
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-green-400 to-blue-400">
                                <div className="h-2 w-2 animate-pulse rounded-full bg-white"></div>
                            </div>
                        </div>
                    </div>

                    {/* Header Summary Statistics */}
                    <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Requests</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{stats.total}</span>
                                    </p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <FileText className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 to-blue-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Approved</p>
                                    <p className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{stats.approved}</span>
                                    </p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <CheckCircle className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{stats.pending}</span>
                                    </p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Clock className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Rejected</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{stats.rejected}</span>
                                    </p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <XCircle className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Filter Options */}
                    <div className="mb-8">
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 to-blue-500/5"></div>
                            <div className="relative p-6">
                                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                    <div className="flex flex-wrap items-center gap-4">
                                        <div className="relative">
                                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                            <input
                                                type="text"
                                                placeholder="Search by employee name..."
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                className="w-full rounded-xl border border-gray-200 bg-white/80 px-10 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400 md:w-64"
                                            />
                                        </div>
                                        
                                        <div className="flex items-center space-x-2">
                                            <FilterIcon className="h-4 w-4 text-gray-500" />
                                            <select 
                                                value={departmentFilter}
                                                onChange={(e) => setDepartmentFilter(e.target.value)}
                                                className="rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400"
                                            >
                                                {departments.map((dept) => (
                                                    <option key={dept} value={dept}>{dept}</option>
                                                ))}
                                            </select>
                                        </div>
                                        
                                        <div className="flex items-center space-x-2">
                                            <FilterIcon className="h-4 w-4 text-gray-500" />
                                            <select 
                                                value={statusFilter}
                                                onChange={(e) => setStatusFilter(e.target.value)}
                                                className="rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400"
                                            >
                                                <option value="All">All Status</option>
                                                <option value="Pending">Pending</option>
                                                <option value="Approved">Approved</option>
                                                <option value="Rejected">Rejected</option>
                                            </select>
                                        </div>
                                        
                                        <div className="flex items-center space-x-2">
                                            <FilterIcon className="h-4 w-4 text-gray-500" />
                                            <select 
                                                value={leaveTypeFilter}
                                                onChange={(e) => setLeaveTypeFilter(e.target.value)}
                                                className="rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400"
                                            >
                                                {leaveTypes.map((type) => (
                                                    <option key={type} value={type}>{type}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center space-x-2">
                                        <button className="group transform rounded-xl bg-gradient-to-br from-blue-500 to-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Plus className="mr-2 inline h-4 w-4" />
                                            New Request
                                        </button>
                                        <button className="group transform rounded-xl bg-gradient-to-br from-gray-500 to-gray-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Download className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* DataTable */}
                    <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 to-blue-500/5"></div>
                        <div className="relative overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
                                <thead className="bg-gray-50/50 text-xs uppercase text-gray-700 dark:bg-gray-800/50 dark:text-gray-400">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">Employee Name</th>
                                        <th scope="col" className="px-6 py-3">Department</th>
                                        <th scope="col" className="px-6 py-3">Leave Type</th>
                                        <th scope="col" className="px-6 py-3">Duration</th>
                                        <th scope="col" className="px-6 py-3">Status</th>
                                        <th scope="col" className="px-6 py-3">Date Requested</th>
                                        <th scope="col" className="px-6 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredRequests.length > 0 ? (
                                        filteredRequests.map((request) => (
                                            <tr 
                                                key={request.id} 
                                                className="border-b border-gray-200 bg-white/50 hover:bg-gray-50/50 dark:border-gray-700 dark:bg-gray-800/50 dark:hover:bg-gray-700/50"
                                            >
                                                <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                    {request.employee}
                                                </td>
                                                <td className="px-6 py-4">{request.department}</td>
                                                <td className="px-6 py-4">{request.type}</td>
                                                <td className="px-6 py-4">
                                                    {request.startDate} to {request.endDate}
                                                    <br />
                                                    <span className="text-xs text-gray-500">({request.days} days)</span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <StatusBadge status={request.status} />
                                                </td>
                                                <td className="px-6 py-4">{request.dateRequested}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex space-x-2">
                                                        {request.status === 'Pending' && (
                                                            <>
                                                                <button className="rounded-lg bg-green-500 px-3 py-1 text-xs font-semibold text-white hover:bg-green-600">
                                                                    Approve
                                                                </button>
                                                                <button className="rounded-lg bg-red-500 px-3 py-1 text-xs font-semibold text-white hover:bg-red-600">
                                                                    Reject
                                                                </button>
                                                            </>
                                                        )}
                                                        <button className="rounded-lg bg-blue-500 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-600">
                                                            View Details
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={7} className="py-8 text-center text-gray-500 dark:text-gray-400">
                                                No leave requests found matching your filters
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        
                        {/* Pagination */}
                        <div className="relative border-t border-gray-200 bg-white/50 px-6 py-4 dark:border-gray-700 dark:bg-gray-800/50">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-700 dark:text-gray-400">
                                    Showing <span className="font-semibold text-gray-900 dark:text-white">1</span> to{' '}
                                    <span className="font-semibold text-gray-900 dark:text-white">{Math.min(filteredRequests.length, 10)}</span> of{' '}
                                    <span className="font-semibold text-gray-900 dark:text-white">{filteredRequests.length}</span> results
                                </div>
                                <div className="flex space-x-2">
                                    <button className="rounded-lg bg-gray-200 px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600">
                                        Previous
                                    </button>
                                    <button className="rounded-lg bg-blue-500 px-3 py-1 text-sm font-medium text-white hover:bg-blue-600">
                                        1
                                    </button>
                                    <button className="rounded-lg bg-gray-200 px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600">
                                        Next
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
