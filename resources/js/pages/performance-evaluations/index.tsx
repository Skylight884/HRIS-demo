import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { AlertTriangle, Award, BarChart3, Download, Eye, FileText, Filter, MoreHorizontal, Plus, Search, Star, ThumbsUp } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Performance Evaluation',
        href: '/performance-evaluations',
    },
];

export default function PerformanceEvaluations() {
    const auth = usePage().props.auth as any;
    const userEmail = auth.user.email;

    // Determine user role based on email
    const isAdmin = userEmail === 'admin@hris.com';
    const isHRManager = userEmail === 'hr@hris.com';
    const isDirector = userEmail === 'director@hris.com';
    const isRegularUser = !isAdmin && !isHRManager && !isDirector;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Penilaian Kinerja - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#0a1826] dark:via-[#101c2c] dark:to-[#0a1826]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Enhanced Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Award className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="bg-gradient-to-r from-blue-600 via-green-600 to-purple-600 bg-clip-text text-3xl font-bold text-transparent">
                                        Performance Evaluation
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">Comprehensive employee performance assessment and feedback</p>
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
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Evaluations</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">1,247</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">+45 this quarter</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Award className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Outstanding</p>
                                    <p className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">234</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">18.8% of total</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <Star className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-orange-50/50 to-yellow-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-orange-800/20 dark:to-yellow-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-orange-500/5 via-yellow-500/5 to-red-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Needs Improvement</p>
                                    <p className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">23</span>
                                    </p>
                                    <p className="text-xs text-orange-600 dark:text-orange-400">1.8% of total</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 shadow-lg">
                                    <AlertTriangle className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-purple-50/50 to-pink-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-purple-800/20 dark:to-pink-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-indigo-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Average Score</p>
                                    <p className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">4.2</span>
                                    </p>
                                    <p className="text-xs text-purple-600 dark:text-purple-400">Out of 5.0</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                    <BarChart3 className="h-6 w-6 text-white" />
                                </div>
                            </div>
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
                                                placeholder="Search evaluations..."
                                                className="w-full rounded-xl border border-gray-200 bg-white/80 px-10 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400"
                                            />
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Filter className="h-4 w-4 text-gray-500" />
                                            <select className="rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400">
                                                <option>All Ratings</option>
                                                <option>Outstanding (5)</option>
                                                <option>Excellent (4)</option>
                                                <option>Good (3)</option>
                                                <option>Fair (2)</option>
                                                <option>Needs Improvement (1)</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button className="group transform rounded-xl bg-gradient-to-br from-blue-500 to-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Plus className="mr-2 inline h-4 w-4" />
                                            New Evaluation
                                        </button>
                                        <button className="group transform rounded-xl bg-gradient-to-br from-gray-500 to-gray-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Download className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Performance Cards */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                name: 'Dr. Sarah Wilson',
                                position: 'Senior Ophthalmologist',
                                department: 'Medical',
                                rating: 5.0,
                                status: 'Outstanding',
                                lastEvaluation: '2024-01-15',
                                nextEvaluation: '2024-04-15',
                                avatar: 'SW',
                                color: 'from-green-500 to-emerald-500',
                                bgColor: 'from-green-50/80 to-emerald-50/80',
                                darkBgColor: 'from-green-900/30 to-emerald-900/30',
                                borderColor: 'border-green-200/50 dark:border-green-700/50',
                            },
                            {
                                name: 'Nurse John Doe',
                                position: 'Head Nurse',
                                department: 'Nursing',
                                rating: 4.8,
                                status: 'Excellent',
                                lastEvaluation: '2024-01-10',
                                nextEvaluation: '2024-04-10',
                                avatar: 'JD',
                                color: 'from-blue-500 to-cyan-500',
                                bgColor: 'from-blue-50/80 to-cyan-50/80',
                                darkBgColor: 'from-blue-900/30 to-cyan-900/30',
                                borderColor: 'border-blue-200/50 dark:border-blue-700/50',
                            },
                            {
                                name: 'Dr. Lisa Brown',
                                position: 'Cardiologist',
                                department: 'Medical',
                                rating: 4.5,
                                status: 'Excellent',
                                lastEvaluation: '2024-01-20',
                                nextEvaluation: '2024-04-20',
                                avatar: 'LB',
                                color: 'from-purple-500 to-pink-500',
                                bgColor: 'from-purple-50/80 to-pink-50/80',
                                darkBgColor: 'from-purple-900/30 to-pink-900/30',
                                borderColor: 'border-purple-200/50 dark:border-purple-700/50',
                            },
                            {
                                name: 'Dr. Mike Johnson',
                                position: 'IT Manager',
                                department: 'IT & Systems',
                                rating: 4.2,
                                status: 'Good',
                                lastEvaluation: '2024-01-05',
                                nextEvaluation: '2024-04-05',
                                avatar: 'MJ',
                                color: 'from-orange-500 to-red-500',
                                bgColor: 'from-orange-50/80 to-red-50/80',
                                darkBgColor: 'from-orange-900/30 to-red-900/30',
                                borderColor: 'border-orange-200/50 dark:border-orange-700/50',
                            },
                            {
                                name: 'Nurse Sarah Wilson',
                                position: 'Emergency Nurse',
                                department: 'Nursing',
                                rating: 3.8,
                                status: 'Good',
                                lastEvaluation: '2024-01-12',
                                nextEvaluation: '2024-04-12',
                                avatar: 'SW',
                                color: 'from-teal-500 to-green-500',
                                bgColor: 'from-teal-50/80 to-green-50/80',
                                darkBgColor: 'from-teal-900/30 to-green-900/30',
                                borderColor: 'border-teal-200/50 dark:border-teal-700/50',
                            },
                            {
                                name: 'Dr. John Doe',
                                position: 'General Practitioner',
                                department: 'Medical',
                                rating: 2.5,
                                status: 'Needs Improvement',
                                lastEvaluation: '2024-01-18',
                                nextEvaluation: '2024-04-18',
                                avatar: 'JD',
                                color: 'from-red-500 to-pink-500',
                                bgColor: 'from-red-50/80 to-pink-50/80',
                                darkBgColor: 'from-red-900/30 to-pink-900/30',
                                borderColor: 'border-red-200/50 dark:border-red-700/50',
                            },
                        ].map((evaluation, index) => (
                            <div
                                key={index}
                                className={`group transform rounded-2xl bg-gradient-to-br ${evaluation.bgColor} shadow-xl backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl dark:${evaluation.darkBgColor} border ${evaluation.borderColor} overflow-hidden`}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                                <div className="relative p-6">
                                    <div className="mb-4 flex items-start justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div
                                                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${evaluation.color} shadow-lg`}
                                            >
                                                <span className="text-sm font-bold text-white">{evaluation.avatar}</span>
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-800 dark:text-gray-200">{evaluation.name}</h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">{evaluation.position}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <span
                                                className={`rounded-full bg-gradient-to-br ${evaluation.color} px-2 py-1 text-xs font-semibold text-white shadow-lg`}
                                            >
                                                {evaluation.status}
                                            </span>
                                            <button className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Rating:</span>
                                            <div className="flex items-center space-x-1">
                                                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{evaluation.rating}</span>
                                                <Star className="h-4 w-4 fill-current text-yellow-500" />
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Department:</span>
                                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{evaluation.department}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Last Evaluation:</span>
                                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{evaluation.lastEvaluation}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Next Evaluation:</span>
                                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{evaluation.nextEvaluation}</span>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <button className="group transform rounded-lg bg-gradient-to-br from-blue-500 to-green-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Eye className="mr-1 inline h-3 w-3" />
                                            View Details
                                        </button>
                                        <div className="flex space-x-2">
                                            <button className="group transform rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                <ThumbsUp className="h-3 w-3" />
                                            </button>
                                            <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                <FileText className="h-3 w-3" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Enhanced Performance Analytics */}
                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        {/* Rating Distribution */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <h3 className="mb-4 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-lg font-bold text-transparent">
                                    Rating Distribution
                                </h3>
                                <div className="space-y-4">
                                    {[
                                        { rating: 'Outstanding (5.0)', count: 234, percentage: 18.8, color: 'from-green-500 to-emerald-500' },
                                        { rating: 'Excellent (4.0-4.9)', count: 456, percentage: 36.6, color: 'from-blue-500 to-cyan-500' },
                                        { rating: 'Good (3.0-3.9)', count: 389, percentage: 31.2, color: 'from-purple-500 to-pink-500' },
                                        { rating: 'Fair (2.0-2.9)', count: 135, percentage: 10.8, color: 'from-orange-500 to-yellow-500' },
                                        { rating: 'Needs Improvement (1.0-1.9)', count: 33, percentage: 2.6, color: 'from-red-500 to-pink-500' },
                                    ].map((item, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">{item.rating}</span>
                                            <div className="flex items-center space-x-3">
                                                <div className="h-2 w-24 rounded-full bg-green-100 dark:bg-green-900/30">
                                                    <div
                                                        className="h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                                                        style={{ width: `${item.percentage}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{item.count}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Department Performance */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <h3 className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-lg font-bold text-transparent">
                                    Department Performance
                                </h3>
                                <div className="space-y-4">
                                    {[
                                        { department: 'Medical', avgRating: 4.6, employees: 534, color: 'from-blue-500 to-cyan-500' },
                                        { department: 'Nursing', avgRating: 4.3, employees: 312, color: 'from-green-500 to-emerald-500' },
                                        { department: 'IT & Systems', avgRating: 4.1, employees: 156, color: 'from-purple-500 to-pink-500' },
                                        { department: 'Finance & HR', avgRating: 3.9, employees: 245, color: 'from-orange-500 to-red-500' },
                                    ].map((dept, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between rounded-xl border border-gray-200/50 bg-gradient-to-br from-gray-50/80 to-white/80 p-3 dark:border-gray-700/50 dark:from-gray-800/30 dark:to-gray-800/30"
                                        >
                                            <div>
                                                <h4 className="font-semibold text-gray-800 dark:text-gray-200">{dept.department}</h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">{dept.employees} employees</p>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <div
                                                    className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${dept.color} shadow-lg`}
                                                >
                                                    <Star className="h-4 w-4 text-white" />
                                                </div>
                                                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-lg font-bold text-transparent">
                                                    {dept.avgRating}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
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
