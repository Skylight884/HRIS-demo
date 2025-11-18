import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Calendar, CheckCircle, Clock, Filter as FilterIcon, Plus, Search, Users } from 'lucide-react';
import { useMemo, useState } from 'react';

type LeaveRequest = {
    id?: number;
    employee?: { id: number; name: string; department?: string };
    type?: string;
    start_date?: string;
    end_date?: string;
    days?: number;
    status?: 'pending' | 'approved' | 'rejected' | string;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Leave & Permissions', href: '/leave-requests' },
    { title: 'Manager View', href: '/leave-requests' },
];

export default function LeaveRequestsManager() {
    const { props } = usePage<{
        department: string;
        requests: { data: LeaveRequest[]; current_page: number; last_page: number };
        stats: { total: number; approved: number; pending: number; rejected: number };
    }>();

    const department = (props as any)?.department ?? '-';
    const requests = (props as any)?.requests?.data ?? [];
    const stats = (props as any)?.stats ?? { total: 0, approved: 0, pending: 0, rejected: 0 };
    const [query, setQuery] = useState<string>('');
    const [status, setStatus] = useState<string>('all');

    const filtered = useMemo(() => {
        return (requests as LeaveRequest[])
            .filter((r) => {
                if (!query) return true;
                const hay = `${r.employee?.name ?? ''} ${r.type ?? ''}`.toLowerCase();
                return hay.includes(query.toLowerCase());
            })
            .filter((r) => {
                if (status === 'all') return true;
                return (r.status ?? '').toLowerCase() === status;
            });
    }, [requests, query, status]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Cuti & Izin - ${department} (Manager)`} />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
                <div className="relative container mx-auto px-4 py-8">
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 shadow-lg">
                                <Users className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Manager • {department}</h1>
                                <p className="text-sm text-gray-600">Department-scoped leave approvals</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Link
                                href="/my-leave-requests"
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-2 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:from-blue-700 hover:to-blue-800"
                            >
                                <Plus className="h-4 w-4" />
                                New Request
                            </Link>
                            <Link
                                href="/dashboard"
                                className="inline-flex items-center gap-2 rounded-lg bg-white/80 px-3 py-2 text-sm shadow hover:bg-white"
                            >
                                <ArrowLeft className="h-4 w-4" /> Back
                            </Link>
                        </div>
                    </div>

                    <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <StatCard label="Total" value={stats.total} icon={<Calendar className="h-5 w-5 text-white" />} />
                        <StatCard
                            label="Approved"
                            value={stats.approved}
                            icon={<CheckCircle className="h-5 w-5 text-white" />}
                            gradient="from-green-500 to-emerald-500"
                        />
                        <StatCard
                            label="Pending"
                            value={stats.pending}
                            icon={<Clock className="h-5 w-5 text-white" />}
                            gradient="from-blue-500 to-cyan-500"
                        />
                        <StatCard label="Rejected" value={stats.rejected} icon={<XBadge />} gradient="from-rose-500 to-red-500" />
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white/80 p-4 shadow">
                        <div className="mb-3 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-800">Department Requests</h2>
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    <input
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                        placeholder="Search by name or type"
                                        className="w-56 rounded-lg border border-gray-200 bg-white px-9 py-2 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <FilterIcon className="h-4 w-4 text-gray-500" />
                                    <select
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value)}
                                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                                    >
                                        <option value="all">All</option>
                                        <option value="pending">Pending</option>
                                        <option value="approved">Approved</option>
                                        <option value="rejected">Rejected</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                            {filtered.length === 0 && (
                                <div className="col-span-full rounded-lg border border-dashed p-8 text-center text-gray-500">No requests yet.</div>
                            )}
                            {filtered.map((r, i) => (
                                <div key={`${r.id ?? i}`} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                                    <div className="mb-2 flex items-start justify-between">
                                        <div>
                                            <p className="font-medium text-gray-900">{r.employee?.name ?? 'Employee'}</p>
                                            <p className="text-xs text-gray-500">
                                                {r.type ?? 'Leave'} • {r.days ?? '-'} days
                                            </p>
                                        </div>
                                        <span
                                            className={`rounded-full px-2 py-0.5 text-xs font-semibold text-white ${
                                                r.status === 'approved' ? 'bg-emerald-500' : r.status === 'rejected' ? 'bg-rose-500' : 'bg-blue-500'
                                            }`}
                                        >
                                            {r.status ?? 'pending'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-xs text-gray-600">
                                        <span>Start: {r.start_date ?? '-'}</span>
                                        <span>End: {r.end_date ?? '-'}</span>
                                    </div>
                                    <div className="mt-3 flex items-center justify-end gap-2">
                                        {r.status === 'pending' && (
                                            <>
                                                <button className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600">
                                                    Approve
                                                </button>
                                                <button className="rounded-lg bg-rose-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-600">
                                                    Reject
                                                </button>
                                            </>
                                        )}
                                        <Link
                                            href={`/leave-requests/${r.id}`}
                                            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-blue-700"
                                        >
                                            Detail
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 text-xs text-gray-500">
                            Showing {filtered.length} of {requests.length} items
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

function StatCard({
    label,
    value,
    icon,
    gradient = 'from-blue-500 to-green-500',
}: {
    label: string;
    value: number;
    icon: React.ReactNode;
    gradient?: string;
}) {
    return (
        <div className={`rounded-2xl border border-gray-200 bg-white/80 p-4 shadow`}>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-600">{label}</p>
                    <p className="text-2xl font-bold text-gray-900">{value}</p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}>{icon}</div>
            </div>
        </div>
    );
}

function XBadge() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
    );
}












