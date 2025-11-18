import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Building2, Filter as FilterIcon, Plus, Search } from 'lucide-react';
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
    { title: 'Department View', href: '/leave-requests/department' },
];

export default function LeaveRequestsDepartment() {
    const { props } = usePage<{
        department: string;
        requests: { data: LeaveRequest[] };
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
            <Head title={`Cuti & Izin - ${department} (Department)`} />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
                <div className="relative container mx-auto px-4 py-8">
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 shadow-lg">
                                <Building2 className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Department • {department}</h1>
                                <p className="text-sm text-gray-600">Overview of all requests in department</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Link
                                href="/my-leave-requests"
                                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-2 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:from-blue-700 hover:to-blue-800"
                            >
                                <Plus className="h-4 w-4" />
                                New Request
                            </Link>
                            <Link
                                href="/leave-requests"
                                className="inline-flex items-center gap-2 rounded-lg bg-white/80 px-3 py-2 text-sm shadow hover:bg-white"
                            >
                                <ArrowLeft className="h-4 w-4" /> Back
                            </Link>
                        </div>
                    </div>

                    <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <Kpi label="Total" value={stats.total} />
                        <Kpi label="Approved" value={stats.approved} color="text-emerald-600" />
                        <Kpi label="Pending" value={stats.pending} color="text-blue-600" />
                        <Kpi label="Rejected" value={stats.rejected} color="text-rose-600" />
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white/80 p-4 shadow">
                        <div className="mb-3 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-gray-800">Requests</h2>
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
                                <div className="col-span-full rounded-lg border border-dashed p-8 text-center text-gray-500">No requests found.</div>
                            )}
                            {filtered.map((r, i) => (
                                <div key={`${r.id ?? i}`} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                                    <div className="mb-2 flex items-start justify-between">
                                        <div className="flex-1">
                                            <p className="font-medium text-gray-900">{r.employee?.name ?? 'Employee'}</p>
                                            <p className="text-xs text-gray-500">
                                                {r.type ?? 'Leave'} • {r.days ?? '-'} days
                                            </p>
                                        </div>
                                        <Link
                                            href={`/leave-requests/${r.id}`}
                                            className="ml-2 rounded-lg bg-blue-600 px-3 py-1 text-xs font-medium text-white transition-colors duration-200 hover:bg-blue-700"
                                        >
                                            Detail
                                        </Link>
                                    </div>
                                    <div className="flex items-center justify-between text-xs text-gray-600">
                                        <span>Start: {r.start_date ?? '-'}</span>
                                        <span>End: {r.end_date ?? '-'}</span>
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

function Kpi({ label, value, color = 'text-gray-900' }: { label: string; value: number; color?: string }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white/80 p-4 shadow">
            <p className="text-sm text-gray-600">{label}</p>
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
        </div>
    );
}












