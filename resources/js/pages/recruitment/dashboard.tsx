import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    Briefcase,
    Calendar,
    CheckCircle,
    Clock,
    Download,
    FileText,
    Filter,
    MapPin,
    MoreHorizontal,
    Plus,
    Search,
    UserPlus,
    Users,
    TrendingUp,
    BarChart3,
    Target,
    Award,
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Recruitment & Selection',
        href: '/recruitment',
    },
];

export default function RecruitmentDashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Recruitment Dashboard - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-[#0a1826] dark:to-[#101c2c]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Enhanced Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <UserPlus className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Recruitment Dashboard</h1>
                                    <p className="text-gray-600 dark:text-gray-400">Comprehensive overview of recruitment activities</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Link
                                    href="/recruitment/manager"
                                    className="group transform rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                                >
                                    <div className="flex items-center space-x-2">
                                        <Users className="h-4 w-4" />
                                        <span>Manager View</span>
                                    </div>
                                </Link>
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-green-400 to-blue-400">
                                    <div className="h-2 w-2 animate-pulse rounded-full bg-white"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Statistics Cards */}
                    <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Positions</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">24</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">+2 this quarter</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Briefcase className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Applications</p>
                                    <p className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent">
                                        312
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">+58 this month</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <FileText className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Interviews</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">24</p>
                                    <p className="text-xs text-blue-600 dark:text-blue-400">Scheduled this week</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Calendar className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Hired</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">12</span>
                                    </p>
                                    <p className="text-xs text-blue-600 dark:text-blue-400">This quarter</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <CheckCircle className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recruitment Metrics */}
                    <div className="mb-8 grid gap-6 md:grid-cols-2">
                        {/* Time to Hire */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="mb-6 flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg">
                                        <Clock className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Time to Hire</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Average hiring process duration</p>
                                    </div>
                                </div>
                                
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">This Month</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">28 days</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Last Quarter</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">32 days</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Industry Benchmark</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">35 days</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Source of Hire */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="mb-6 flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                        <TrendingUp className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Source of Hire</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Where candidates are coming from</p>
                                    </div>
                                </div>
                                
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Job Portals</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">42%</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Referrals</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">28%</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Social Media</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">18%</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Direct</span>
                                        <span className="font-semibold text-gray-900 dark:text-white">12%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Job Postings */}
                    <div className="mb-8 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                        <div className="relative p-6">
                            <div className="mb-6 flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg">
                                        <Briefcase className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Recent Job Postings</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Latest positions opened for recruitment</p>
                                    </div>
                                </div>
                                <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
                                    <Plus className="h-4 w-4" />
                                    New Position
                                </button>
                            </div>
                            
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {[
                                    {
                                        title: 'Senior Ophthalmologist',
                                        department: 'Medical',
                                        location: 'Jakarta',
                                        type: 'Full-time',
                                        applications: 32,
                                        status: 'Active',
                                        avatar: 'SO',
                                        color: 'from-blue-500 to-cyan-500',
                                        statusColor: 'from-green-500 to-emerald-500',
                                    },
                                    {
                                        title: 'IT Security Specialist',
                                        department: 'IT & Systems',
                                        location: 'Jakarta',
                                        type: 'Full-time',
                                        applications: 28,
                                        status: 'Active',
                                        avatar: 'IT',
                                        color: 'from-purple-500 to-indigo-500',
                                        statusColor: 'from-green-500 to-emerald-500',
                                    },
                                    {
                                        title: 'HR Business Partner',
                                        department: 'Human Resources',
                                        location: 'Bandung',
                                        type: 'Full-time',
                                        applications: 19,
                                        status: 'Active',
                                        avatar: 'HR',
                                        color: 'from-green-500 to-emerald-500',
                                        statusColor: 'from-green-500 to-emerald-500',
                                    },
                                ].map((job, index) => (
                                    <div
                                        key={index}
                                        className="transform overflow-hidden rounded-xl border border-gray-200 bg-white/80 p-4 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800/80"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div
                                                    className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${job.color} shadow-md`}
                                                >
                                                    <span className="text-sm font-bold text-white">{job.avatar}</span>
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-gray-900 dark:text-white">{job.title}</h4>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                                        {job.department} • {job.location}
                                                    </p>
                                                </div>
                                            </div>
                                            <div
                                                className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${job.statusColor}`}
                                            >
                                                <div className="h-1.5 w-1.5 rounded-full bg-current"></div>
                                                {job.status}
                                            </div>
                                        </div>
                                        <div className="mt-4 flex items-center justify-between">
                                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                                <FileText className="mr-1 h-4 w-4" />
                                                {job.applications} applications
                                            </div>
                                            <button className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                                                View
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Upcoming Interviews */}
                    <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                        <div className="relative p-6">
                            <div className="mb-6 flex items-center space-x-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500 shadow-lg">
                                    <Calendar className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">Upcoming Interviews</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Scheduled for the next 7 days</p>
                                </div>
                            </div>
                            
                            <div className="space-y-4">
                                {[
                                    {
                                        candidate: 'Dr. Sarah Johnson',
                                        position: 'Senior Ophthalmologist',
                                        time: 'Today, 10:00 AM',
                                        interviewer: 'Dr. Michael Chen',
                                        color: 'from-blue-500 to-cyan-500',
                                    },
                                    {
                                        candidate: 'Ahmad Rahman',
                                        position: 'IT Security Specialist',
                                        time: 'Tomorrow, 2:30 PM',
                                        interviewer: 'Lisa Wang',
                                        color: 'from-purple-500 to-indigo-500',
                                    },
                                    {
                                        candidate: 'Maria Garcia',
                                        position: 'HR Business Partner',
                                        time: 'Jan 25, 9:15 AM',
                                        interviewer: 'Robert Kim',
                                        color: 'from-green-500 to-emerald-500',
                                    },
                                ].map((interview, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between rounded-lg border border-gray-200 bg-white/80 p-4 dark:border-slate-700 dark:bg-slate-800/80"
                                    >
                                        <div className="flex items-center space-x-4">
                                            <div
                                                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${interview.color} shadow-lg`}
                                            >
                                                <UserPlus className="h-5 w-5 text-white" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-900 dark:text-white">{interview.candidate}</h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    {interview.position} • {interview.time}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">{interview.interviewer}</p>
                                            <p className="text-xs text-gray-600 dark:text-gray-400">Interviewer</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}