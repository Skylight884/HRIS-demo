import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';

export default function ManagerRequestsIndex({ requests }: any) {
    return (
        <AppLayout>
            <Head title="Manager Requests" />
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">Manager Requests</h1>
                        <p className="text-sm text-gray-500">Create and track your staffing requests</p>
                    </div>
                    <Link
                        href="/manager-requests/create"
                        className="group relative rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2 text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg"
                    >
                        <span className="absolute inset-0 rounded-xl bg-white/10 opacity-0 transition group-hover:opacity-100"></span>
                        New Request
                    </Link>
                </div>
                <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
                    <table className="w-full table-auto text-sm">
                        <thead>
                            <tr className="border-b bg-gradient-to-r from-blue-50 to-green-50">
                                <th className="p-3 text-left">Type</th>
                                <th className="p-3 text-left">Position</th>
                                <th className="p-3 text-left">Headcount</th>
                                <th className="p-3 text-left">Status</th>
                                <th className="p-3 text-left">Submitted</th>
                                <th className="p-3"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {requests?.data?.map((r: any) => (
                                <tr key={r.id} className="border-b last:border-0 hover:bg-blue-50/30">
                                    <td className="p-3 capitalize">{r.request_type.replace('_', ' ')}</td>
                                    <td className="p-3">{r.target_position_title}</td>
                                    <td className="p-3">{r.headcount}</td>
                                    <td className="p-3">
                                        <span
                                            className={`rounded-full px-2 py-1 text-xs font-semibold ${r.status === 'submitted' ? 'bg-blue-100 text-blue-700' : r.status === 'hr_reviewed' ? 'bg-yellow-100 text-yellow-700' : r.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                                        >
                                            {r.status}
                                        </span>
                                    </td>
                                    <td className="p-3">{new Date(r.created_at).toLocaleDateString('id-ID')}</td>
                                    <td className="p-3 text-right">
                                        <Link href={`/manager-requests/${r.id}`} className="rounded-lg px-3 py-1 text-blue-600 hover:bg-blue-50">
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}












