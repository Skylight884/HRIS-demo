import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Award, BarChart3, CreditCard, DollarSign, Download, Filter, MoreHorizontal, Receipt, Search } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Payroll & Salary',
        href: '/payroll',
    },
];

export default function Payroll() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Payroll & Gaji - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-[#0a1826] dark:to-[#101c2c]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Enhanced Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <DollarSign className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        Payroll & Salary
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">Perhitungan gaji, tunjangan, pajak, dan slip gaji digital</p>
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
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Payroll</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">Rp 8.5M</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">+5% from last month</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <DollarSign className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Average Salary</p>
                                    <p className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">Rp 6.8M</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">Per employee</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <CreditCard className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Allowances</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">Rp 1.2M</span>
                                    </p>
                                    <p className="text-xs text-blue-600 dark:text-blue-400">14.1% of total</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Award className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Tax Deductions</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">Rp 1.5M</span>
                                    </p>
                                    <p className="text-xs text-blue-600 dark:text-blue-400">17.6% of total</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Receipt className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Search and Filter */}
                    <div className="mb-8">
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 to-blue-500/5"></div>
                            <div className="relative p-6">
                                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="relative">
                                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                            <input
                                                type="text"
                                                placeholder="Search payroll records..."
                                                className="w-full rounded-xl border border-gray-200 bg-white/80 px-10 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400"
                                            />
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Filter className="h-4 w-4 text-gray-500" />
                                            <select className="rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400">
                                                <option>All Departments</option>
                                                <option>Medical</option>
                                                <option>Nursing</option>
                                                <option>Administration</option>
                                                <option>IT & Systems</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button className="group transform rounded-xl bg-gradient-to-br from-blue-500 to-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <DollarSign className="mr-2 inline h-4 w-4" />
                                            Generate Payroll
                                        </button>
                                        <button className="group transform rounded-xl bg-gradient-to-br from-gray-500 to-gray-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Download className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Payroll Records */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                name: 'Dr. Sarah Wilson',
                                department: 'Medical',
                                position: 'Senior Doctor',
                                salary: 'Rp 15,000,000',
                                allowances: 'Rp 2,500,000',
                                deductions: 'Rp 2,750,000',
                                netSalary: 'Rp 14,750,000',
                                status: 'Paid',
                                avatar: 'SW',
                                color: 'from-blue-500 to-cyan-500',
                                bgColor: 'from-blue-50/80 to-cyan-50/80',
                                darkBgColor: 'from-blue-900/30 to-cyan-900/30',
                                borderColor: 'border-blue-200/50 dark:border-blue-700/50',
                            },
                            {
                                name: 'Nurse John Doe',
                                department: 'Nursing',
                                position: 'Head Nurse',
                                salary: 'Rp 8,500,000',
                                allowances: 'Rp 1,200,000',
                                deductions: 'Rp 1,445,000',
                                netSalary: 'Rp 8,255,000',
                                status: 'Paid',
                                avatar: 'JD',
                                color: 'from-green-500 to-emerald-500',
                                bgColor: 'from-green-50/80 to-emerald-50/80',
                                darkBgColor: 'from-green-900/30 to-emerald-900/30',
                                borderColor: 'border-green-200/50 dark:border-green-700/50',
                            },
                            {
                                name: 'HR Manager',
                                department: 'Human Resources',
                                position: 'HR Manager',
                                salary: 'Rp 12,000,000',
                                allowances: 'Rp 1,800,000',
                                deductions: 'Rp 2,340,000',
                                netSalary: 'Rp 11,460,000',
                                status: 'Pending',
                                avatar: 'HR',
                                color: 'from-blue-500 to-green-500',
                                bgColor: 'from-blue-50/80 to-green-50/80',
                                darkBgColor: 'from-blue-900/30 to-green-900/30',
                                borderColor: 'border-blue-200/50 dark:border-blue-700/50',
                            },
                            {
                                name: 'Admin User',
                                department: 'IT & Systems',
                                position: 'System Administrator',
                                salary: 'Rp 10,000,000',
                                allowances: 'Rp 1,500,000',
                                deductions: 'Rp 1,950,000',
                                netSalary: 'Rp 9,550,000',
                                status: 'Paid',
                                avatar: 'AU',
                                color: 'from-blue-500 to-green-500',
                                bgColor: 'from-blue-50/80 to-green-50/80',
                                darkBgColor: 'from-blue-900/30 to-green-900/30',
                                borderColor: 'border-blue-200/50 dark:border-blue-700/50',
                            },
                            {
                                name: 'Dr. Lisa Brown',
                                department: 'Medical',
                                position: 'Specialist Doctor',
                                salary: 'Rp 18,000,000',
                                allowances: 'Rp 3,000,000',
                                deductions: 'Rp 3,510,000',
                                netSalary: 'Rp 17,490,000',
                                status: 'Paid',
                                avatar: 'LB',
                                color: 'from-blue-500 to-green-500',
                                bgColor: 'from-blue-50/80 to-green-50/80',
                                darkBgColor: 'from-blue-900/30 to-green-900/30',
                                borderColor: 'border-blue-200/50 dark:border-blue-700/50',
                            },
                            {
                                name: 'Nurse Mike Johnson',
                                department: 'Nursing',
                                position: 'Staff Nurse',
                                salary: 'Rp 6,500,000',
                                allowances: 'Rp 800,000',
                                deductions: 'Rp 1,105,000',
                                netSalary: 'Rp 6,195,000',
                                status: 'Processing',
                                avatar: 'MJ',
                                color: 'from-blue-500 to-cyan-500',
                                bgColor: 'from-blue-50/80 to-cyan-50/80',
                                darkBgColor: 'from-blue-900/30 to-cyan-900/30',
                                borderColor: 'border-blue-200/50 dark:border-blue-700/50',
                            },
                        ].map((record, index) => (
                            <div
                                key={index}
                                className={`group transform rounded-2xl bg-gradient-to-br ${record.bgColor} shadow-xl backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl dark:${record.darkBgColor} border ${record.borderColor} overflow-hidden`}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-500/5 to-blue-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                                <div className="relative p-6">
                                    <div className="mb-4 flex items-start justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div
                                                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${record.color} shadow-lg`}
                                            >
                                                <span className="text-sm font-bold text-white">{record.avatar}</span>
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-800 dark:text-gray-200">{record.name}</h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">{record.position}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <span
                                                className={`rounded-full bg-gradient-to-br ${record.color} px-2 py-1 text-xs font-semibold text-white shadow-lg`}
                                            >
                                                {record.status}
                                            </span>
                                            <button className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Department:</span>
                                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{record.department}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Base Salary:</span>
                                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{record.salary}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Allowances:</span>
                                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{record.allowances}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Deductions:</span>
                                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{record.deductions}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">Net Salary:</span>
                                            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-sm font-bold text-transparent">
                                                {record.netSalary}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <button className="group transform rounded-lg bg-gradient-to-br from-blue-500 to-green-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Receipt className="mr-1 inline h-3 w-3" />
                                            View Payslip
                                        </button>
                                        <div className="flex space-x-2">
                                            <button className="group transform rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                <Download className="h-3 w-3" />
                                            </button>
                                            <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                <BarChart3 className="h-3 w-3" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Enhanced Pagination */}
                    <div className="mt-8 flex items-center justify-between">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Showing 1 to 6 of 1,247 results</p>
                        <div className="flex items-center space-x-2">
                            <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                Previous
                            </button>
                            <button className="group transform rounded-lg bg-gradient-to-br from-blue-500 to-green-500 px-3 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                1
                            </button>
                            <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                2
                            </button>
                            <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                3
                            </button>
                            <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
