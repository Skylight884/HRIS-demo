import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Download, Edit, Eye, Filter, Lock, MoreHorizontal, Search, Shield, UserCheck, UserPlus, Users } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User Management',
        href: '/users',
    },
];

export default function UsersIndex() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User Management - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#0a1826] dark:via-[#101c2c] dark:to-[#0a1826]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Enhanced Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Users className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">User Management</h1>
                                    <p className="text-gray-600 dark:text-gray-400">Kelola pengguna sistem, hak akses, dan keamanan</p>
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
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Users</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">23</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">+19 from last month</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Users className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Medical Staff</p>
                                    <p className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">9</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">39.1% of total</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <UserCheck className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-orange-50/50 to-yellow-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-orange-800/20 dark:to-yellow-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-orange-500/5 via-yellow-500/5 to-red-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Corporate Staff</p>
                                    <p className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">10</span>
                                    </p>
                                    <p className="text-xs text-orange-600 dark:text-orange-400">43.5% of total</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 shadow-lg">
                                    <Shield className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-purple-50/50 to-pink-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-purple-800/20 dark:to-pink-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-indigo-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Users</p>
                                    <p className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">21</span>
                                    </p>
                                    <p className="text-xs text-purple-600 dark:text-purple-400">91.3% active</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                    <Lock className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* User Management Info Section */}
                    <div className="mt-8 mb-10 rounded-2xl border border-blue-200/30 bg-gradient-to-br from-blue-50/80 to-green-50/80 p-8 shadow-xl dark:border-blue-700/30 dark:from-blue-900/40 dark:to-green-900/30">
                        <h2 className="mb-4 flex items-center text-2xl font-bold text-gray-900 dark:text-white">
                            <Lock className="mr-2 h-6 w-6 text-blue-500 dark:text-blue-400" /> User Roles & Permissions
                        </h2>
                        <p className="mb-4 text-gray-700 dark:text-gray-300">
                            Assign roles and permissions to control access to sensitive HRIS features. Each user can have one of the following roles:
                        </p>
                        <ul className="mb-6 list-disc pl-6 text-gray-800 dark:text-gray-200">
                            <li>
                                <b>Admin:</b> Full access to all modules and settings.
                            </li>
                            <li>
                                <b>HR Manager:</b> Manage employees, leave, payroll, and performance.
                            </li>
                            <li>
                                <b>Director:</b> View analytics, approve requests, and oversee HR operations.
                            </li>
                            <li>
                                <b>Employee/User:</b> View personal data, request leave, and access self-service features.
                            </li>
                        </ul>
                        <div className="flex items-center rounded-xl bg-blue-100/80 p-4 text-blue-900 shadow dark:bg-blue-900/40 dark:text-blue-100">
                            <Shield className="mr-3 h-5 w-5 text-blue-500 dark:text-blue-300" />
                            <span className="font-semibold">Security Tip:</span>
                            <span className="ml-2">Regularly review user permissions and use strong, unique passwords for all accounts.</span>
                        </div>
                    </div>

                    {/* User Access Analytics Section */}
                    <div className="mb-10 rounded-2xl border border-cyan-200/30 bg-gradient-to-br from-cyan-50/80 to-blue-50/80 p-8 shadow-xl dark:border-cyan-700/30 dark:from-cyan-900/40 dark:to-blue-900/30">
                        <h2 className="mb-4 flex items-center text-2xl font-bold text-gray-900 dark:text-white">
                            <Eye className="mr-2 h-6 w-6 text-cyan-500 dark:text-cyan-400" /> User Access Analytics
                        </h2>
                        <div className="mb-4 flex flex-col md:flex-row md:items-center md:space-x-8">
                            <div className="flex-1">
                                <div className="flex h-32 w-full items-center justify-center rounded-lg bg-gradient-to-r from-cyan-200 to-blue-200 text-lg font-semibold text-cyan-700 dark:from-cyan-800 dark:to-blue-800 dark:text-cyan-100">
                                    [Access Chart Placeholder]
                                </div>
                            </div>
                            <div className="mt-4 md:mt-0 md:w-1/3">
                                <ul className="space-y-2 text-gray-800 dark:text-gray-200">
                                    <li>
                                        <b>Most Active Role:</b> HR Manager
                                    </li>
                                    <li>
                                        <b>Peak Login Time:</b> 08:00 - 10:00 AM
                                    </li>
                                    <li>
                                        <b>Last Password Change:</b> 2 days ago
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Recent Security Events Section */}
                    <div className="mb-10 rounded-2xl border border-red-200/30 bg-gradient-to-br from-red-50/80 to-orange-50/80 p-8 shadow-xl dark:border-red-700/30 dark:from-red-900/40 dark:to-orange-900/30">
                        <h2 className="mb-4 flex items-center text-2xl font-bold text-gray-900 dark:text-white">
                            <Shield className="mr-2 h-6 w-6 text-red-500 dark:text-red-400" /> Recent Security Events
                        </h2>
                        <ul className="space-y-2 text-gray-800 dark:text-gray-200">
                            <li>
                                <b>2024-07-02 09:15:</b> Suspicious login attempt blocked for user{' '}
                                <span className="font-mono">unknown@rsmata.com</span>
                            </li>
                            <li>
                                <b>2024-07-01 18:40:</b> Password reset requested for <span className="font-mono">admin@rsmata.com</span>
                            </li>
                            <li>
                                <b>2024-07-01 10:22:</b> User <span className="font-mono">dr.jane@rsmata.com</span> promoted to <b>Admin</b>
                            </li>
                            <li>
                                <b>2024-06-30 17:05:</b> User <span className="font-mono">hr.staff@rsmata.com</span> account <b>locked</b>
                            </li>
                        </ul>
                    </div>

                    {/* Role Assignment Guide Section */}
                    <div className="mb-10 rounded-2xl border border-yellow-200/30 bg-gradient-to-br from-yellow-50/80 to-orange-50/80 p-8 shadow-xl dark:border-yellow-700/30 dark:from-yellow-900/40 dark:to-orange-900/30">
                        <h2 className="mb-4 flex items-center text-2xl font-bold text-gray-900 dark:text-white">
                            <UserPlus className="mr-2 h-6 w-6 text-yellow-500 dark:text-yellow-400" /> Role Assignment Guide
                        </h2>
                        <ul className="list-disc space-y-2 pl-6 text-gray-800 dark:text-gray-200">
                            <li>
                                Assign <b>Admin</b> only to trusted personnel who require full access.
                            </li>
                            <li>
                                Use <b>HR Manager</b> for those managing employee data and HR processes.
                            </li>
                            <li>
                                Directors should have <b>view and approval</b> rights, not edit rights.
                            </li>
                            <li>Regularly review and update user roles as staff responsibilities change.</li>
                            <li>Document all role changes for audit and compliance purposes.</li>
                        </ul>
                    </div>

                    {/* Enhanced Search and Filter */}
                    <div className="mb-8">
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="relative">
                                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                            <input
                                                type="text"
                                                placeholder="Search users..."
                                                className="w-full rounded-xl border border-gray-200 bg-white/80 px-10 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400"
                                            />
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Filter className="h-4 w-4 text-gray-500" />
                                            <select className="rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400">
                                                <option>All Roles</option>
                                                <option>Admin</option>
                                                <option>HR Manager</option>
                                                <option>Director</option>
                                                <option>Medical Staff</option>
                                                <option>Corporate Staff</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button className="group transform rounded-xl bg-gradient-to-br from-blue-500 to-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <UserPlus className="mr-2 inline h-4 w-4" />
                                            Add User
                                        </button>
                                        <button className="group transform rounded-xl bg-gradient-to-br from-gray-500 to-gray-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Download className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced User Cards */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                name: 'Admin User',
                                email: 'admin@hris.com',
                                role: 'Admin',
                                department: 'IT & Systems',
                                status: 'Active',
                                lastLogin: '2024-01-20 09:30',
                                avatar: 'AU',
                                color: 'from-blue-500 to-cyan-500',
                                bgColor: 'from-blue-50/80 to-cyan-50/80',
                                darkBgColor: 'from-blue-900/30 to-cyan-900/30',
                                borderColor: 'border-blue-200/50 dark:border-blue-700/50',
                            },
                            {
                                name: 'HR Manager',
                                email: 'hr@hris.com',
                                role: 'HR Manager',
                                department: 'Human Resources',
                                status: 'Active',
                                lastLogin: '2024-01-20 08:45',
                                avatar: 'HR',
                                color: 'from-green-500 to-emerald-500',
                                bgColor: 'from-green-50/80 to-emerald-50/80',
                                darkBgColor: 'from-green-900/30 to-emerald-900/30',
                                borderColor: 'border-green-200/50 dark:border-green-700/50',
                            },
                            {
                                name: 'Director',
                                email: 'director@hris.com',
                                role: 'Director',
                                department: 'Management',
                                status: 'Active',
                                lastLogin: '2024-01-20 10:15',
                                avatar: 'DR',
                                color: 'from-purple-500 to-pink-500',
                                bgColor: 'from-purple-50/80 to-pink-50/80',
                                darkBgColor: 'from-purple-900/30 to-pink-900/30',
                                borderColor: 'border-purple-200/50 dark:border-purple-700/50',
                            },
                            {
                                name: 'Dr. Sarah Wilson',
                                email: 'sarah.wilson@hospital.com',
                                role: 'Medical Staff',
                                department: 'Medical',
                                status: 'Active',
                                lastLogin: '2024-01-19 16:20',
                                avatar: 'SW',
                                color: 'from-orange-500 to-red-500',
                                bgColor: 'from-orange-50/80 to-red-50/80',
                                darkBgColor: 'from-orange-900/30 to-red-900/30',
                                borderColor: 'border-orange-200/50 dark:border-orange-700/50',
                            },
                            {
                                name: 'Nurse John Doe',
                                email: 'john.doe@hospital.com',
                                role: 'Medical Staff',
                                department: 'Nursing',
                                status: 'Active',
                                lastLogin: '2024-01-20 07:30',
                                avatar: 'JD',
                                color: 'from-teal-500 to-green-500',
                                bgColor: 'from-teal-50/80 to-green-50/80',
                                darkBgColor: 'from-teal-900/30 to-green-900/30',
                                borderColor: 'border-teal-200/50 dark:border-teal-700/50',
                            },
                            {
                                name: 'Dr. Lisa Brown',
                                email: 'lisa.brown@hospital.com',
                                role: 'Medical Staff',
                                department: 'Medical',
                                status: 'Active',
                                lastLogin: '2024-01-20 08:00',
                                avatar: 'LB',
                                color: 'from-indigo-500 to-blue-500',
                                bgColor: 'from-indigo-50/80 to-blue-50/80',
                                darkBgColor: 'from-indigo-900/30 to-blue-900/30',
                                borderColor: 'border-indigo-200/50 dark:border-indigo-700/50',
                            },
                        ].map((user, index) => (
                            <div
                                key={index}
                                className={`group transform rounded-2xl bg-gradient-to-br ${user.bgColor} shadow-xl backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl dark:${user.darkBgColor} border ${user.borderColor} overflow-hidden`}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                                <div className="relative p-6">
                                    <div className="mb-4 flex items-start justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div
                                                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${user.color} shadow-lg`}
                                            >
                                                <span className="text-sm font-bold text-white">{user.avatar}</span>
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-800 dark:text-gray-200">{user.name}</h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">{user.role}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <span
                                                className={`rounded-full bg-gradient-to-br ${user.color} px-2 py-1 text-xs font-semibold text-white shadow-lg`}
                                            >
                                                {user.status}
                                            </span>
                                            <button className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Email:</span>
                                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{user.email}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Department:</span>
                                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{user.department}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Last Login:</span>
                                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{user.lastLogin}</span>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <button className="group transform rounded-lg bg-gradient-to-br from-blue-500 to-green-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Eye className="mr-1 inline h-3 w-3" />
                                            View Details
                                        </button>
                                        <div className="flex space-x-2">
                                            <button className="group transform rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                <Edit className="h-3 w-3" />
                                            </button>
                                            <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                <Lock className="h-3 w-3" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Enhanced Pagination */}
                    <div className="mt-8 flex items-center justify-between">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Showing 1 to 6 of 23 results</p>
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
