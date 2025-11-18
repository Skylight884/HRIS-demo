import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { CheckCircle, Clock, Shield, Users, XCircle } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Absensi & Kehadiran',
        href: '/attendance',
    },
];

type Employee = {
    id: number;
    name: string;
    department?: string | null;
    position?: string | null;
};

type Paginated<T> = { 
    data: T[]; 
    links: { url: string | null; label: string; active: boolean }[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
};

export default function Attendance() {
    const { props } = usePage<{
        employees?: Paginated<Employee>;
        departments?: string[];
        statistics?: {
            totalEmployees: number;
            presentToday: number;
            absentToday: number;
            onLeave: number;
            lateArrivals: number;
        };
        userRole?: string;
    }>();
    
    const { employees, departments, statistics, userRole } = props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Absensi & Kehadiran - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
                <div className="container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Absensi & Kehadiran</h1>
                                <p className="text-gray-600 mt-2">Monitor kehadiran, lembur, dan statistik absensi</p>
                                
                                {userRole && (
                                    <div className="mt-3">
                                        {(userRole === 'admin' || userRole === 'hr' || userRole === 'director') && (
                                            <div className="inline-flex items-center rounded-lg bg-purple-100 px-3 py-1 text-sm text-purple-800">
                                                <Shield className="mr-2 h-4 w-4" />
                                                Full access to all attendance data
                                            </div>
                                        )}
                                        {userRole === 'manager' && (
                                            <div className="inline-flex items-center rounded-lg bg-green-100 px-3 py-1 text-sm text-green-800">
                                                <Users className="mr-2 h-4 w-4" />
                                                Viewing your department's attendance
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            <div className="flex items-center space-x-3">
                                {/* Show Manager Attendance button only for managers, not for admins */}
                                {userRole === 'manager' && (
                                    <Link
                                        href="/attendance/manager"
                                        className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-sm font-medium text-white hover:shadow-lg"
                                    >
                                        <div className="flex items-center space-x-2">
                                            <Shield className="h-4 w-4" />
                                            <span>Manager Attendance</span>
                                        </div>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Statistics Cards */}
                    {statistics && (
                        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Total Employees</p>
                                        <p className="text-3xl font-bold text-gray-900">{statistics.totalEmployees}</p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                                        <Users className="h-6 w-6 text-blue-600" />
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Present Today</p>
                                        <p className="text-3xl font-bold text-green-600">{statistics.presentToday}</p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                                        <CheckCircle className="h-6 w-6 text-green-600" />
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Absent Today</p>
                                        <p className="text-3xl font-bold text-red-600">{statistics.absentToday}</p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                                        <XCircle className="h-6 w-6 text-red-600" />
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Late Arrivals</p>
                                        <p className="text-3xl font-bold text-orange-600">{statistics.lateArrivals}</p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                                        <Clock className="h-6 w-6 text-orange-600" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Employee List */}
                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-semibold text-gray-900">Employee List</h2>
                            <div className="text-sm text-gray-600">
                                {employees?.total} employees
                            </div>
                        </div>

                        {employees && employees.data.length > 0 ? (
                            <div className="overflow-hidden rounded-lg border border-gray-200">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Employee
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Department
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Position
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {employees.data.map((employee) => (
                                            <tr key={employee.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-500">
                                                        {employee.department || 'No Department'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm text-gray-500">
                                                        {employee.position || 'No Position'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <Link 
                                                        href={`/attendance/history/${employee.id}`}
                                                        className="text-blue-600 hover:text-blue-900"
                                                    >
                                                        View History
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                
                                {/* Pagination */}
                                {employees.links && employees.links.length > 3 && (
                                    <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                                        <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                            <div>
                                                <p className="text-sm text-gray-700">
                                                    Showing <span className="font-medium">{employees.from}</span> to{' '}
                                                    <span className="font-medium">{employees.to}</span> of{' '}
                                                    <span className="font-medium">{employees.total}</span> results
                                                </p>
                                            </div>
                                            <div>
                                                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                                    {employees.links.map((link, index) => (
                                                        <Link
                                                            key={index}
                                                            href={link.url || ''}
                                                            className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                                                link.active
                                                                    ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                                                                    : link.url
                                                                    ? 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                                                                    : 'bg-white border-gray-300 text-gray-300 cursor-not-allowed'
                                                            }`}
                                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                                        />
                                                    ))}
                                                </nav>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <Users className="mx-auto h-12 w-12 text-gray-400" />
                                <h3 className="mt-2 text-sm font-medium text-gray-900">No employees found</h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    There are no employees in the system yet.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}