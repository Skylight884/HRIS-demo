import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import {
    Activity,
    Award,
    BarChart3,
    Building,
    Building2,
    Download,
    Eye,
    Filter,
    MoreHorizontal,
    Search,
    Star,
    Stethoscope,
    Target,
    TrendingUp,
    UserPlus,
    Users,
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Organization & Structure',
        href: '/organization',
    },
];

export default function Organization() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Organisasi & Struktur - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#0a1826] dark:via-[#101c2c] dark:to-[#0a1826]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Enhanced Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Building2 className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Organization & Structure</h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Struktur organisasi, info unit/departemen, dan relasi antar posisi
                                    </p>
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
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Departments</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">12</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">+1 from last month</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Building className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Positions</p>
                                    <p className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">1,247</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">Average 104 per dept</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <Users className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-orange-50/50 to-yellow-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-orange-800/20 dark:to-yellow-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-orange-500/5 via-yellow-500/5 to-red-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Medical Staff</p>
                                    <p className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">567</span>
                                    </p>
                                    <p className="text-xs text-orange-600 dark:text-orange-400">45.5% of total</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 shadow-lg">
                                    <Stethoscope className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-purple-50/50 to-pink-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-purple-800/20 dark:to-pink-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-indigo-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Corporate Staff</p>
                                    <p className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">680</span>
                                    </p>
                                    <p className="text-xs text-purple-600 dark:text-purple-400">54.5% of total</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                    <Building2 className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Organizational Insights */}
                    <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <div className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="mb-4 flex items-center justify-between">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <TrendingUp className="h-5 w-5 text-white" />
                                </div>
                                <span className="text-xs font-semibold text-green-600 dark:text-green-400">+12%</span>
                            </div>
                            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Growth Rate</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Organization has grown by 12% this year with new departments and positions.
                            </p>
                        </div>

                        <div className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="mb-4 flex items-center justify-between">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <UserPlus className="h-5 w-5 text-white" />
                                </div>
                                <span className="text-xs font-semibold text-green-600 dark:text-green-400">+8%</span>
                            </div>
                            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">New Hires</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">89 new employees joined this quarter across all departments.</p>
                        </div>

                        <div className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-orange-50/50 to-yellow-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-orange-800/20 dark:to-yellow-800/20">
                            <div className="mb-4 flex items-center justify-between">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 shadow-lg">
                                    <Award className="h-5 w-5 text-white" />
                                </div>
                                <span className="text-xs font-semibold text-orange-600 dark:text-orange-400">95%</span>
                            </div>
                            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Retention Rate</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Excellent employee retention rate with strong organizational culture.
                            </p>
                        </div>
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
                                                placeholder="Search departments..."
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
                                                <option>Human Resources</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button className="group transform rounded-xl bg-gradient-to-br from-blue-500 to-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Building className="mr-2 inline h-4 w-4" />
                                            Edit Structure
                                        </button>
                                        <button className="group transform rounded-xl bg-gradient-to-br from-gray-500 to-gray-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Download className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Organization Sections */}
                    <div className="mb-8">
                        <h2 className="mb-6 bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 bg-clip-text text-2xl font-bold text-transparent">
                            Department Overview
                        </h2>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    name: 'Medical Department',
                                    staff: 234,
                                    manager: 'Dr. Sarah Wilson',
                                    status: 'Active',
                                    color: 'from-blue-500 to-cyan-500',
                                    bgColor: 'from-blue-50/80 to-cyan-50/80',
                                    darkBgColor: 'from-blue-900/30 to-cyan-900/30',
                                    borderColor: 'border-blue-200/50 dark:border-blue-700/50',
                                    specialties: ['Cardiology', 'Neurology', 'Orthopedics'],
                                    growth: '+15%',
                                    budget: '$2.4M',
                                },
                                {
                                    name: 'Nursing Department',
                                    staff: 333,
                                    manager: 'Nurse John Doe',
                                    status: 'Active',
                                    color: 'from-green-500 to-emerald-500',
                                    bgColor: 'from-green-50/80 to-emerald-50/80',
                                    darkBgColor: 'from-green-900/30 to-emerald-900/30',
                                    borderColor: 'border-green-200/50 dark:border-green-700/50',
                                    specialties: ['ICU', 'Emergency', 'Pediatrics'],
                                    growth: '+8%',
                                    budget: '$1.8M',
                                },
                                {
                                    name: 'Administration',
                                    staff: 156,
                                    manager: 'HR Manager',
                                    status: 'Active',
                                    color: 'from-orange-500 to-yellow-500',
                                    bgColor: 'from-orange-50/80 to-yellow-50/80',
                                    darkBgColor: 'from-orange-900/30 to-yellow-900/30',
                                    borderColor: 'border-orange-200/50 dark:border-orange-700/50',
                                    specialties: ['HR', 'Finance', 'Operations'],
                                    growth: '+12%',
                                    budget: '$1.2M',
                                },
                                {
                                    name: 'IT & Systems',
                                    staff: 89,
                                    manager: 'Admin User',
                                    status: 'Active',
                                    color: 'from-purple-500 to-pink-500',
                                    bgColor: 'from-purple-50/80 to-pink-50/80',
                                    darkBgColor: 'from-purple-900/30 to-pink-900/30',
                                    borderColor: 'border-purple-200/50 dark:border-purple-700/50',
                                    specialties: ['Software', 'Infrastructure', 'Security'],
                                    growth: '+25%',
                                    budget: '$800K',
                                },
                                {
                                    name: 'Human Resources',
                                    staff: 67,
                                    manager: 'HR Manager',
                                    status: 'Active',
                                    color: 'from-teal-500 to-green-500',
                                    bgColor: 'from-teal-50/80 to-green-50/80',
                                    darkBgColor: 'from-teal-900/30 to-green-900/30',
                                    borderColor: 'border-teal-200/50 dark:border-teal-700/50',
                                    specialties: ['Recruitment', 'Training', 'Benefits'],
                                    growth: '+5%',
                                    budget: '$600K',
                                },
                                {
                                    name: 'Finance & Accounting',
                                    staff: 45,
                                    manager: 'Finance Director',
                                    status: 'Active',
                                    color: 'from-indigo-500 to-blue-500',
                                    bgColor: 'from-indigo-50/80 to-blue-50/80',
                                    darkBgColor: 'from-indigo-900/30 to-blue-900/30',
                                    borderColor: 'border-indigo-200/50 dark:border-indigo-700/50',
                                    specialties: ['Accounting', 'Budgeting', 'Audit'],
                                    growth: '+10%',
                                    budget: '$500K',
                                },
                            ].map((dept, index) => (
                                <div
                                    key={index}
                                    className={`group transform rounded-2xl bg-gradient-to-br ${dept.bgColor} shadow-xl backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl dark:${dept.darkBgColor} border ${dept.borderColor} overflow-hidden`}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                                    <div className="relative p-6">
                                        <div className="mb-4 flex items-start justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div
                                                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${dept.color} shadow-lg`}
                                                >
                                                    <Building2 className="h-6 w-6 text-white" />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-gray-800 dark:text-gray-200">{dept.name}</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">{dept.manager}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span
                                                    className={`rounded-full bg-gradient-to-br ${dept.color} px-2 py-1 text-xs font-semibold text-white shadow-lg`}
                                                >
                                                    {dept.status}
                                                </span>
                                                <button className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-gray-600 dark:text-gray-400">Staff Count:</span>
                                                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{dept.staff}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-gray-600 dark:text-gray-400">Growth:</span>
                                                <span className="text-sm font-medium text-green-600 dark:text-green-400">{dept.growth}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-gray-600 dark:text-gray-400">Budget:</span>
                                                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{dept.budget}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-gray-600 dark:text-gray-400">Specialties:</span>
                                                <span className="text-xs text-gray-500 dark:text-gray-400">{dept.specialties.length}</span>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between">
                                            <button className="group transform rounded-lg bg-gradient-to-br from-blue-500 to-green-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                <Eye className="mr-1 inline h-3 w-3" />
                                                View Details
                                            </button>
                                            <div className="flex space-x-2">
                                                <button className="group transform rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                    <Users className="h-3 w-3" />
                                                </button>
                                                <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                    <Building2 className="h-3 w-3" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Department Performance Metrics */}
                    <div className="mb-8">
                        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Department Performance Metrics</h2>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            <div className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                        <BarChart3 className="h-5 w-5 text-white" />
                                    </div>
                                    <span className="text-xs font-semibold text-green-600 dark:text-green-400">+18%</span>
                                </div>
                                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Efficiency Score</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Overall organizational efficiency improved by 18% this quarter.
                                </p>
                            </div>

                            <div className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                        <Target className="h-5 w-5 text-white" />
                                    </div>
                                    <span className="text-xs font-semibold text-green-600 dark:text-green-400">92%</span>
                                </div>
                                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Goal Achievement</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">92% of departmental goals achieved this fiscal year.</p>
                            </div>

                            <div className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-orange-50/50 to-yellow-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-orange-800/20 dark:to-yellow-800/20">
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 shadow-lg">
                                        <Activity className="h-5 w-5 text-white" />
                                    </div>
                                    <span className="text-xs font-semibold text-orange-600 dark:text-orange-400">+25%</span>
                                </div>
                                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Productivity</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Productivity increased by 25% with new workflow systems.</p>
                            </div>

                            <div className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-purple-50/50 to-pink-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-purple-800/20 dark:to-pink-800/20">
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                        <Star className="h-5 w-5 text-white" />
                                    </div>
                                    <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">4.8/5</span>
                                </div>
                                <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Satisfaction</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Employee satisfaction score of 4.8 out of 5 stars.</p>
                            </div>
                        </div>
                    </div>

                    

                    {/* Enhanced Organizational Hierarchy */}
                    <div className="mb-8">
                        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Organizational Hierarchy</h2>
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="space-y-6">
                                    {/* Level 1 - Director */}
                                    <div className="flex justify-center">
                                        <div className="group transform rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 p-4 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <div className="text-center">
                                                <h3 className="font-bold">Director</h3>
                                                <p className="text-sm opacity-90">Hospital Director</p>
                                                <p className="text-xs opacity-75">Dr. Michael Johnson</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Level 2 - Department Heads */}
                                    <div className="flex justify-center space-x-8">
                                        {[
                                            {
                                                title: 'Medical Director',
                                                name: 'Dr. Sarah Wilson',
                                                color: 'from-blue-500 to-cyan-500',
                                                dept: 'Medical',
                                            },
                                            { title: 'HR Director', name: 'HR Manager', color: 'from-green-500 to-emerald-500', dept: 'HR' },
                                            { title: 'IT Director', name: 'Admin User', color: 'from-orange-500 to-yellow-500', dept: 'IT' },
                                            {
                                                title: 'Finance Director',
                                                name: 'Finance Manager',
                                                color: 'from-purple-500 to-pink-500',
                                                dept: 'Finance',
                                            },
                                        ].map((head, index) => (
                                            <div
                                                key={index}
                                                className={`group transform rounded-lg bg-gradient-to-br ${head.color} p-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl`}
                                            >
                                                <div className="text-center">
                                                    <h4 className="text-sm font-semibold">{head.title}</h4>
                                                    <p className="text-xs opacity-90">{head.name}</p>
                                                    <p className="text-xs opacity-75">{head.dept}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Level 3 - Staff */}
                                    <div className="flex justify-center space-x-4">
                                        {[
                                            {
                                                title: 'Medical Staff',
                                                count: '234',
                                                color: 'from-blue-500 to-cyan-500',
                                                roles: ['Doctors', 'Specialists'],
                                            },
                                            {
                                                title: 'Nursing Staff',
                                                count: '333',
                                                color: 'from-green-500 to-emerald-500',
                                                roles: ['Nurses', 'Technicians'],
                                            },
                                            {
                                                title: 'Admin Staff',
                                                count: '156',
                                                color: 'from-orange-500 to-yellow-500',
                                                roles: ['Managers', 'Coordinators'],
                                            },
                                            {
                                                title: 'IT Staff',
                                                count: '89',
                                                color: 'from-purple-500 to-pink-500',
                                                roles: ['Developers', 'Support'],
                                            },
                                            {
                                                title: 'Support Staff',
                                                count: '435',
                                                color: 'from-teal-500 to-green-500',
                                                roles: ['Maintenance', 'Security'],
                                            },
                                        ].map((staff, index) => (
                                            <div
                                                key={index}
                                                className={`group transform rounded-lg bg-gradient-to-br ${staff.color} p-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl`}
                                            >
                                                <div className="text-center">
                                                    <h4 className="text-sm font-semibold">{staff.title}</h4>
                                                    <p className="text-xs opacity-90">{staff.count} employees</p>
                                                    <p className="text-xs opacity-75">{staff.roles.join(', ')}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Reporting Structure */}
                    <div className="mb-8">
                        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Reporting Structure</h2>
                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                                <div className="p-6">
                                    <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Direct Reports</h3>
                                    <div className="space-y-3">
                                        {[
                                            { name: 'Dr. Sarah Wilson', role: 'Medical Director', reports: 45 },
                                            { name: 'Nurse John Doe', role: 'Nursing Director', reports: 67 },
                                            { name: 'HR Manager', role: 'HR Director', reports: 23 },
                                            { name: 'Admin User', role: 'IT Director', reports: 34 },
                                        ].map((person, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between rounded-lg bg-white/50 p-3 dark:bg-slate-800/50"
                                            >
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">{person.name}</p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">{person.role}</p>
                                                </div>
                                                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                                                    {person.reports} reports
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                                <div className="p-6">
                                    <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Department Leaders</h3>
                                    <div className="space-y-3">
                                        {[
                                            { dept: 'Cardiology', leader: 'Dr. Emily Chen', staff: 28 },
                                            { dept: 'Emergency', leader: 'Dr. Mike Johnson', staff: 45 },
                                            { dept: 'Pediatrics', leader: 'Dr. Lisa Wang', staff: 32 },
                                            { dept: 'Surgery', leader: 'Dr. Robert Kim', staff: 38 },
                                        ].map((dept, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between rounded-lg bg-white/50 p-3 dark:bg-slate-800/50"
                                            >
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white">{dept.dept}</p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">{dept.leader}</p>
                                                </div>
                                                <span className="text-sm font-semibold text-green-600 dark:text-green-400">{dept.staff} staff</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Pagination */}
                    <div className="mt-8 flex items-center justify-between">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Showing 1 to 6 of 12 departments</p>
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
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
