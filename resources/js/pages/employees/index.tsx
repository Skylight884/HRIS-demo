import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Users, Search, Filter } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Data Karyawan',
        href: '/employees',
    },
];

type Employee = {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    department: string | null;
    employment_status: string | null;
    contract_end_date: string | null;
};

type EmployeesPageProps = {
    employees: {
        data: Employee[];
        links: Array<{ url: string | null; label: string; active: boolean }>;
        current_page: number;
        last_page: number;
        from: number | null;
        to: number | null;
        total: number;
    };
    departments: string[];
    filters: {
        department: string;
        contract_status: string;
    };
    auth?: {
        user?: {
            role?: string;
        };
    };
};

export default function Employees() {
    const { props } = usePage<EmployeesPageProps>();
    const { employees, departments, filters, auth } = props;
    
    const [departmentFilter, setDepartmentFilter] = useState(filters.department);
    const [contractStatusFilter, setContractStatusFilter] = useState(filters.contract_status);

    const handleFilter = () => {
        const params = new URLSearchParams(window.location.search);
        
        if (departmentFilter !== 'all') {
            params.set('department', departmentFilter);
        } else {
            params.delete('department');
        }
        
        if (contractStatusFilter !== 'all') {
            params.set('contract_status', contractStatusFilter);
        } else {
            params.delete('contract_status');
        }
        
        // Remove page parameter to reset to first page when filtering
        params.delete('page');
        
        window.location.href = `${window.location.pathname}?${params.toString()}`;
    };

    const clearFilters = () => {
        setDepartmentFilter('all');
        setContractStatusFilter('all');
        window.location.href = window.location.pathname;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Data Karyawan - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
                <div className="container mx-auto px-4 py-8">
                    <div className="mb-8">
                        <div className="flex items-center space-x-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                <Users className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">Employee Data</h1>
                                <p className="text-gray-600">Manage and view all employee information</p>
                            </div>
                        </div>
                    </div>

                    {/* Filter Section */}
                    <div className="mb-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                            <h2 className="text-xl font-semibold text-gray-800 mb-4 md:mb-0">Filter Employees</h2>
                            <div className="flex space-x-2">
                                <button
                                    onClick={clearFilters}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                                >
                                    Clear Filters
                                </button>
                                <button
                                    onClick={handleFilter}
                                    className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 flex items-center"
                                >
                                    <Filter className="w-4 h-4 mr-2" />
                                    Apply Filters
                                </button>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                                <select
                                    value={departmentFilter}
                                    onChange={(e) => setDepartmentFilter(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                >
                                    <option value="all">All Departments</option>
                                    {departments.map((dept, index) => (
                                        <option key={index} value={dept}>{dept}</option>
                                    ))}
                                </select>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Contract Status</label>
                                <select
                                    value={contractStatusFilter}
                                    onChange={(e) => setContractStatusFilter(e.target.value)}
                                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                >
                                    <option value="all">All Contracts</option>
                                    <option value="active">Active</option>
                                    <option value="expiring_soon">Expiring Soon (30 days)</option>
                                    <option value="expired">Expired</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                            <h2 className="text-xl font-semibold text-gray-800">Employee List</h2>
                            <div className="text-sm text-gray-600 mt-2 md:mt-0">
                                Showing {employees.total} employees
                            </div>
                        </div>
                        
                        {employees && employees.data && employees.data.length > 0 ? (
                            <>
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {employees.data.map((employee) => (
                                        <div key={employee.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                            <h3 className="font-semibold text-gray-800">{employee.name}</h3>
                                            <p className="text-gray-600 text-sm">{employee.email}</p>
                                            <p className="text-gray-500 text-sm">{employee.department || 'No Department'}</p>
                                            {employee.employment_status && (
                                                <p className="text-gray-500 text-sm mt-1">
                                                    <span className="font-medium">Status:</span> {employee.employment_status}
                                                </p>
                                            )}
                                            {employee.contract_end_date && (
                                                <p className="text-gray-500 text-sm mt-1">
                                                    <span className="font-medium">Contract Ends:</span> {new Date(employee.contract_end_date).toLocaleDateString()}
                                                </p>
                                            )}
                                            {employee.phone && (
                                                <p className="text-gray-500 text-sm mt-1">{employee.phone}</p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                
                                {/* Pagination */}
                                {employees.links && employees.links.length > 3 && (
                                    <div className="mt-6 flex items-center justify-between">
                                        <div className="text-sm text-gray-700">
                                            Showing <span className="font-medium">{employees.from}</span> to <span className="font-medium">{employees.to}</span> of{' '}
                                            <span className="font-medium">{employees.total}</span> results
                                        </div>
                                        <div className="flex space-x-2">
                                            {employees.links.map((link, index) => (
                                                <Link
                                                    key={index}
                                                    href={link.url || ''}
                                                    className={`px-3 py-1 rounded-md text-sm ${
                                                        link.active
                                                            ? 'bg-blue-500 text-white'
                                                            : link.url
                                                            ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                    }`}
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-8">
                                <Users className="mx-auto h-12 w-12 text-gray-400" />
                                <h3 className="mt-2 text-sm font-medium text-gray-900">No employees found</h3>
                                <p className="mt-1 text-sm text-gray-500">Try adjusting your filters to see more results.</p>
                                <div className="mt-4">
                                    <button
                                        onClick={clearFilters}
                                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}