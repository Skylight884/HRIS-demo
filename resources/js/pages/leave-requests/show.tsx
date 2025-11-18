import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import { Head, Link } from '@inertiajs/react';
import { AlertCircle, ArrowLeft, CheckCircle, Clock, FileText, User, XCircle } from 'lucide-react';

interface LeaveRequest {
    id: number;
    employee: {
        id: number;
        name: string;
        department: string;
        position: string;
        email: string;
        phone: string;
    };
    leave_type: string;
    start_date: string;
    end_date: string;
    days_requested: number;
    reason: string;
    status: 'pending' | 'approved' | 'rejected';
    created_at: string;
    updated_at: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
}

interface Props {
    request: LeaveRequest;
    user: User;
}

export default function LeaveRequestShow({ request, user }: Props) {
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'approved':
                return <CheckCircle className="h-5 w-5 text-green-500" />;
            case 'rejected':
                return <XCircle className="h-5 w-5 text-red-500" />;
            case 'pending':
                return <AlertCircle className="h-5 w-5 text-yellow-500" />;
            default:
                return <AlertCircle className="h-5 w-5 text-gray-500" />;
        }
    };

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

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const calculateDuration = () => {
        const start = new Date(request.start_date);
        const end = new Date(request.end_date);
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        return diffDays;
    };

    return (
        <AppSidebarLayout>
            <Head title={`Leave Request #${request.id}`} />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
                <div className="container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="mb-4 flex items-center gap-4">
                            <Link
                                href="/leave-requests/department"
                                className="flex items-center gap-2 rounded-lg px-4 py-2 text-gray-600 transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                <span className="text-sm font-medium">Back to Leave Requests</span>
                            </Link>
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">Leave Request Details</h1>
                                <p className="text-gray-600 dark:text-gray-400">Request ID: #{request.id}</p>
                            </div>

                            <div className="flex items-center gap-3">
                                {getStatusIcon(request.status)}
                                <span className={`rounded-full border px-4 py-2 text-sm font-medium ${getStatusColor(request.status)}`}>
                                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Main Content */}
                        <div className="space-y-6 lg:col-span-2">
                            {/* Request Information */}
                            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                                <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-gray-900 dark:text-white">
                                    <FileText className="h-5 w-5 text-blue-600" />
                                    Request Information
                                </h2>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Leave Type</label>
                                        <p className="font-medium text-gray-900 dark:text-white">{request.leave_type}</p>
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Duration</label>
                                        <p className="font-medium text-gray-900 dark:text-white">
                                            {request.days_requested} day{request.days_requested > 1 ? 's' : ''}
                                        </p>
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Start Date</label>
                                        <p className="font-medium text-gray-900 dark:text-white">{formatDate(request.start_date)}</p>
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">End Date</label>
                                        <p className="font-medium text-gray-900 dark:text-white">{formatDate(request.end_date)}</p>
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Reason</label>
                                    <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
                                        <p className="text-gray-900 dark:text-white">{request.reason}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Employee Information */}
                            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                                <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-gray-900 dark:text-white">
                                    <User className="h-5 w-5 text-green-600" />
                                    Employee Information
                                </h2>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                                        <p className="font-medium text-gray-900 dark:text-white">{request.employee.name}</p>
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Position</label>
                                        <p className="font-medium text-gray-900 dark:text-white">{request.employee.position}</p>
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Department</label>
                                        <p className="font-medium text-gray-900 dark:text-white">{request.employee.department}</p>
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                                        <p className="font-medium text-gray-900 dark:text-white">{request.employee.email}</p>
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
                                        <p className="font-medium text-gray-900 dark:text-white">{request.employee.phone}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Timeline */}
                            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-white">
                                    <Clock className="h-5 w-5 text-purple-600" />
                                    Timeline
                                </h3>

                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1.5 h-3 w-3 rounded-full bg-blue-500"></div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">Request Submitted</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(request.created_at)}</p>
                                        </div>
                                    </div>

                                    {request.status !== 'pending' && (
                                        <div className="flex items-start gap-3">
                                            <div
                                                className={`mt-1.5 h-3 w-3 rounded-full ${
                                                    request.status === 'approved' ? 'bg-green-500' : 'bg-red-500'
                                                }`}
                                            ></div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900 dark:text-white">
                                                    {request.status === 'approved' ? 'Request Approved' : 'Request Rejected'}
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(request.updated_at)}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Quick Actions */}
                            {user.role === 'manager' && request.status === 'pending' && (
                                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                                    <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Quick Actions</h3>

                                    <div className="space-y-3">
                                        <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 font-medium text-white transition-colors duration-200 hover:bg-green-700">
                                            <CheckCircle className="h-4 w-4" />
                                            Approve Request
                                        </button>

                                        <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition-colors duration-200 hover:bg-red-700">
                                            <XCircle className="h-4 w-4" />
                                            Reject Request
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Request Summary */}
                            <div className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-green-50 p-6 dark:border-blue-700 dark:from-blue-900/20 dark:to-green-900/20">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Request Summary</h3>

                                <div className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Total Days:</span>
                                        <span className="font-medium text-gray-900 dark:text-white">{request.days_requested}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Duration:</span>
                                        <span className="font-medium text-gray-900 dark:text-white">{calculateDuration()} days</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-600 dark:text-gray-400">Status:</span>
                                        <span
                                            className={`font-medium ${
                                                request.status === 'approved'
                                                    ? 'text-green-600'
                                                    : request.status === 'rejected'
                                                      ? 'text-red-600'
                                                      : 'text-yellow-600'
                                            }`}
                                        >
                                            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppSidebarLayout>
    );
}












