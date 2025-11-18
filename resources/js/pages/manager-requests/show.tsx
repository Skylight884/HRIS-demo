import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { AlertCircle, ArrowLeft, Building, Calendar, CheckCircle, Clock, Forward, User, Users } from 'lucide-react';

export default function ManagerRequestsShow({ request, canApprove, canForward, userRole, isCreator }: any) {
    function forward() {
        router.post(`/manager-requests/${request.id}/forward`);
    }
    function approve() {
        router.post(`/manager-requests/${request.id}/decide`, { decision: 'approved' });
    }
    function reject() {
        router.post(`/manager-requests/${request.id}/decide`, { decision: 'rejected' });
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'submitted':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'hr_reviewed':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'approved':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'rejected':
                return 'bg-red-100 text-red-800 border-red-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'submitted':
                return <Clock className="h-4 w-4" />;
            case 'hr_reviewed':
                return <Forward className="h-4 w-4" />;
            case 'approved':
                return <CheckCircle className="h-4 w-4" />;
            case 'rejected':
                return <AlertCircle className="h-4 w-4" />;
            default:
                return <Clock className="h-4 w-4" />;
        }
    };

    return (
        <AppLayout>
            <Head title={`Request #${request.id}`} />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>
                <div className="relative container mx-auto px-4 py-8">
                    {/* Header Section */}
                    <div className="mb-8">
                        <div className="mb-6 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-xl">
                                    <Building className="h-5 w-5" />
                                </div>
                                <div>
                                    <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent">
                                        Request #{request.id}
                                    </h1>
                                    <p className="mt-1 text-lg text-gray-600 dark:text-gray-300">
                                        {request.request_type.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())} Request
                                    </p>
                                </div>
                            </div>
                            <Link
                                href="/manager-requests"
                                className="group flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 shadow-sm transition-all duration-300 hover:scale-105 hover:bg-gray-50 hover:shadow-md dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300"
                            >
                                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-green-500">
                                    <ArrowLeft className="h-3 w-3 text-white" />
                                </div>
                                Back to Requests
                            </Link>
                        </div>

                        {/* Status Banner */}
                        <div
                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${getStatusColor(request.status)}`}
                        >
                            {getStatusIcon(request.status)}
                            <span className="capitalize">{request.status.replace('_', ' ')}</span>
                            {request.current_approver_role && (
                                <>
                                    <span className="mx-2">•</span>
                                    <span>With {request.current_approver_role}</span>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-3">
                        {/* Main Content - Left Side */}
                        <div className="space-y-6 lg:col-span-2">
                            {/* Summary Card */}
                            <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-xl backdrop-blur transition-all duration-300 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/90">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5 opacity-0 transition-opacity group-hover:opacity-100"></div>
                                <div className="relative">
                                    <div className="mb-4 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-green-500 text-white">
                                            <User className="h-5 w-5" />
                                        </div>
                                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Request Summary</h2>
                                    </div>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                                                    <Building className="h-4 w-4" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Type</p>
                                                    <p className="font-medium capitalize">{request.request_type.replace('_', ' ')}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400">
                                                    <User className="h-4 w-4" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Position</p>
                                                    <p className="font-medium">{request.target_position_title}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400">
                                                    <Users className="h-4 w-4" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Headcount</p>
                                                    <p className="font-medium">{request.headcount}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400">
                                                    <Calendar className="h-4 w-4" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Employment</p>
                                                    <p className="font-medium capitalize">{request.employment_type}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Justification Card */}
                            <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-xl backdrop-blur transition-all duration-300 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/90">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5 opacity-0 transition-opacity group-hover:opacity-100"></div>
                                <div className="relative">
                                    <div className="mb-4 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                                            <AlertCircle className="h-5 w-5" />
                                        </div>
                                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Justification</h2>
                                    </div>
                                    <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50">
                                        <p className="leading-relaxed text-gray-700 dark:text-gray-300">{request.justification}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Sidebar */}
                        <div className="space-y-6">
                            {/* Approval Actions */}
                            {!isCreator && (canApprove || canForward) && (
                                <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-xl backdrop-blur transition-all duration-300 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/90">
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5 opacity-0 transition-opacity group-hover:opacity-100"></div>
                                    <div className="relative">
                                        <div className="mb-4 flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                                                <CheckCircle className="h-5 w-5" />
                                            </div>
                                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Approval Actions</h2>
                                        </div>
                                        <div className="space-y-3">
                                            {canForward && (
                                                <button
                                                    onClick={forward}
                                                    className="group/btn relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-blue-700 hover:shadow-xl"
                                                >
                                                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity group-hover/btn:opacity-100"></div>
                                                    <div className="relative flex items-center justify-center gap-2">
                                                        <Forward className="h-4 w-4" />
                                                        Forward to Director
                                                    </div>
                                                </button>
                                            )}
                                            {canApprove && (
                                                <>
                                                    <button
                                                        onClick={approve}
                                                        className="group/btn relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-green-600 hover:to-emerald-600 hover:shadow-xl"
                                                    >
                                                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity group-hover/btn:opacity-100"></div>
                                                        <div className="relative flex items-center justify-center gap-2">
                                                            <CheckCircle className="h-4 w-4" />
                                                            Approve
                                                        </div>
                                                    </button>
                                                    <button
                                                        onClick={reject}
                                                        className="group/btn relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-red-500 to-pink-500 px-4 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-red-600 hover:to-pink-600 hover:shadow-xl"
                                                    >
                                                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity group-hover/btn:opacity-100"></div>
                                                        <div className="relative flex items-center justify-center gap-2">
                                                            <AlertCircle className="h-4 w-4" />
                                                            Reject
                                                        </div>
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Request Status for Creator */}
                            {isCreator && (
                                <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-xl backdrop-blur transition-all duration-300 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800/90">
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5 opacity-0 transition-opacity group-hover:opacity-100"></div>
                                    <div className="relative">
                                        <div className="mb-4 flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
                                                <Clock className="h-5 w-5" />
                                            </div>
                                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Request Status</h2>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-900/20">
                                                <p className="text-sm leading-relaxed text-blue-800 dark:text-blue-200">
                                                    Your request is currently being reviewed by the appropriate team members.
                                                </p>
                                            </div>
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm text-gray-500 dark:text-gray-400">Status:</span>
                                                    <span className="font-medium text-gray-900 capitalize dark:text-white">
                                                        {request.status.replace('_', ' ')}
                                                    </span>
                                                </div>
                                                {request.current_approver_role && (
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-500 dark:text-gray-400">With:</span>
                                                        <span className="font-medium text-gray-900 capitalize dark:text-white">
                                                            {request.current_approver_role}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}












