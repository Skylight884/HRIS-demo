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
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Recruitment & Selection',
        href: '/recruitment',
    },
];

export default function Recruitment() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Rekrutmen & Seleksi - HRIS Rumah Sakit Mata" />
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
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Recruitment & Selection</h1>
                                    <p className="text-gray-600 dark:text-gray-400">Manage job postings, applications, and hiring process</p>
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
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Jobs</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">12</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">+3 new this month</p>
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
                                        234
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">+45 this week</p>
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
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">18</p>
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
                                        <span className="dark:text-white">8</span>
                                    </p>
                                    <p className="text-xs text-blue-600 dark:text-blue-400">This month</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <CheckCircle className="h-6 w-6 text-white" />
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
                                                placeholder="Search jobs or candidates..."
                                                className="w-full rounded-xl border border-gray-200 bg-white/80 px-10 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400"
                                            />
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Filter className="h-4 w-4 text-gray-500" />
                                            <select className="rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400">
                                                <option>All Departments</option>
                                                <option>Medical</option>
                                                <option>Nursing</option>
                                                <option>IT & Systems</option>
                                                <option>Finance & HR</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button className="group transform rounded-xl bg-gradient-to-br from-blue-500 to-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Plus className="mr-2 inline h-4 w-4" />
                                            Post Job
                                        </button>
                                        <button className="group transform rounded-xl bg-gradient-to-br from-gray-500 to-gray-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Download className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Job Posting Cards */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                title: 'Senior Ophthalmologist',
                                department: 'Medical',
                                location: 'Jakarta',
                                type: 'Full-time',
                                applications: 45,
                                status: 'Active',
                                avatar: 'SO',
                                color: 'from-blue-500 to-cyan-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                            {
                                title: 'Emergency Nurse',
                                department: 'Nursing',
                                location: 'Jakarta',
                                type: 'Full-time',
                                applications: 32,
                                status: 'Active',
                                avatar: 'EN',
                                color: 'from-green-500 to-emerald-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                            {
                                title: 'IT System Administrator',
                                department: 'IT & Systems',
                                location: 'Jakarta',
                                type: 'Full-time',
                                applications: 28,
                                status: 'Active',
                                avatar: 'IT',
                                color: 'from-blue-500 to-green-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                            {
                                title: 'HR Manager',
                                department: 'Finance & HR',
                                location: 'Jakarta',
                                type: 'Full-time',
                                applications: 18,
                                status: 'Active',
                                avatar: 'HR',
                                color: 'from-blue-500 to-green-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                            {
                                title: 'Medical Equipment Technician',
                                department: 'Medical',
                                location: 'Jakarta',
                                type: 'Full-time',
                                applications: 22,
                                status: 'Active',
                                avatar: 'ME',
                                color: 'from-blue-500 to-green-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                            {
                                title: 'Finance Specialist',
                                department: 'Finance & HR',
                                location: 'Jakarta',
                                type: 'Full-time',
                                applications: 15,
                                status: 'Active',
                                avatar: 'FS',
                                color: 'from-blue-500 to-cyan-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                        ].map((job, index) => (
                            <div
                                key={index}
                                className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-xl backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-500/5 to-blue-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                                <div className="relative p-6">
                                    <div className="mb-4 flex items-start justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div
                                                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${job.color} shadow-lg`}
                                            >
                                                <span className="text-sm font-bold text-white">{job.avatar}</span>
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-800 dark:text-gray-200">{job.title}</h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">{job.department}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <span
                                                className={`rounded-full bg-gradient-to-r ${job.statusColor} px-3 py-1 text-xs font-semibold text-white shadow-lg`}
                                            >
                                                {job.status}
                                            </span>
                                            <button className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center space-x-2">
                                            <MapPin className="h-4 w-4 text-gray-400" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Location: {job.location}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Clock className="h-4 w-4 text-gray-400" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Type: {job.type}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Users className="h-4 w-4 text-gray-400" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Applications: {job.applications}</span>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <Link
                                            href="/recruitment/manager"
                                            className="group transform rounded-lg bg-gradient-to-br from-blue-500 to-green-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                                        >
                                            View Details
                                        </Link>
                                        <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            Edit
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Recent Applications & Interview Schedule */}
                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        {/* Recent Applications */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="mb-6 flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                        <FileText className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Recent Applications</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Latest job applications</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        {
                                            name: 'Sarah Johnson',
                                            position: 'Senior Ophthalmologist',
                                            status: 'Under Review',
                                            date: '2 hours ago',
                                            avatar: 'SJ',
                                            color: 'from-blue-500 to-cyan-500',
                                            statusColor: 'from-blue-500 to-green-500',
                                        },
                                        {
                                            name: 'Michael Chen',
                                            position: 'IT System Administrator',
                                            status: 'Shortlisted',
                                            date: '4 hours ago',
                                            avatar: 'MC',
                                            color: 'from-blue-500 to-green-500',
                                            statusColor: 'from-green-500 to-emerald-500',
                                        },
                                        {
                                            name: 'Lisa Rodriguez',
                                            position: 'Emergency Nurse',
                                            status: 'Interview Scheduled',
                                            date: '6 hours ago',
                                            avatar: 'LR',
                                            color: 'from-green-500 to-emerald-500',
                                            statusColor: 'from-blue-500 to-cyan-500',
                                        },
                                        {
                                            name: 'David Kim',
                                            position: 'Finance Specialist',
                                            status: 'Rejected',
                                            date: '1 day ago',
                                            avatar: 'DK',
                                            color: 'from-indigo-500 to-blue-500',
                                            statusColor: 'from-blue-500 to-green-500',
                                        },
                                    ].map((application, index) => (
                                        <div
                                            key={index}
                                            className="group transform overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-white/50 via-gray-50/30 to-white/30 p-4 transition-all duration-300 hover:scale-105 dark:border-slate-600/30 dark:from-slate-800/30 dark:via-gray-800/20 dark:to-slate-800/30"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-3">
                                                    <div
                                                        className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${application.color} shadow-lg`}
                                                    >
                                                        <span className="text-sm font-bold text-white">{application.avatar}</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold text-gray-800 dark:text-white">{application.name}</h4>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">{application.position}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <span
                                                        className={`rounded-full bg-gradient-to-r ${application.statusColor} px-3 py-1 text-xs font-semibold text-white shadow-lg`}
                                                    >
                                                        {application.status}
                                                    </span>
                                                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{application.date}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Interview Schedule */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="mb-6 flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                        <Calendar className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Interview Schedule</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Upcoming interviews</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        {
                                            name: 'Lisa Rodriguez',
                                            position: 'Emergency Nurse',
                                            time: 'Today, 2:00 PM',
                                            interviewer: 'Nurse Manager',
                                            avatar: 'LR',
                                            color: 'from-green-500 to-emerald-500',
                                        },
                                        {
                                            name: 'Michael Chen',
                                            position: 'IT System Administrator',
                                            time: 'Tomorrow, 10:00 AM',
                                            interviewer: 'IT Director',
                                            avatar: 'MC',
                                            color: 'from-purple-500 to-pink-500',
                                        },
                                        {
                                            name: 'Sarah Johnson',
                                            position: 'Senior Ophthalmologist',
                                            time: 'Tomorrow, 3:00 PM',
                                            interviewer: 'Medical Director',
                                            avatar: 'SJ',
                                            color: 'from-blue-500 to-cyan-500',
                                        },
                                        {
                                            name: 'Alex Thompson',
                                            position: 'HR Manager',
                                            time: 'Wednesday, 11:00 AM',
                                            interviewer: 'HR Director',
                                            avatar: 'AT',
                                            color: 'from-orange-500 to-red-500',
                                        },
                                    ].map((interview, index) => (
                                        <div
                                            key={index}
                                            className="group transform overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-white/50 via-gray-50/30 to-white/30 p-4 transition-all duration-300 hover:scale-105 dark:border-slate-600/30 dark:from-slate-800/30 dark:via-gray-800/20 dark:to-slate-800/30"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-3">
                                                    <div
                                                        className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${interview.color} shadow-lg`}
                                                    >
                                                        <span className="text-sm font-bold text-white">{interview.avatar}</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold text-gray-800 dark:text-white">{interview.name}</h4>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">{interview.position}</p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                                            Interviewer: {interview.interviewer}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm font-semibold text-gray-800 dark:text-white">{interview.time}</p>
                                                    <button className="group mt-2 transform rounded-lg bg-gradient-to-br from-blue-500 to-green-500 px-3 py-1 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                        Join
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Candidate Pipeline */}
                    <div className="mt-8 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                        <div className="relative p-6">
                            <div className="mb-6 flex items-center space-x-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg">
                                    <Users className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">Candidate Pipeline</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Recruitment funnel overview</p>
                                </div>
                            </div>

                            <div className="grid gap-6 md:grid-cols-4">
                                <div className="text-center">
                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg">
                                        <span className="text-2xl font-bold text-white">234</span>
                                    </div>
                                    <h4 className="font-semibold text-gray-800 dark:text-white">Applied</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Total applications</p>
                                </div>
                                <div className="text-center">
                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 shadow-lg">
                                        <span className="text-2xl font-bold text-white">45</span>
                                    </div>
                                    <h4 className="font-semibold text-gray-800 dark:text-white">Under Review</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Being evaluated</p>
                                </div>
                                <div className="text-center">
                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                        <span className="text-2xl font-bold text-white">18</span>
                                    </div>
                                    <h4 className="font-semibold text-gray-800 dark:text-white">Shortlisted</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Ready for interview</p>
                                </div>
                                <div className="text-center">
                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                        <span className="text-2xl font-bold text-white">8</span>
                                    </div>
                                    <h4 className="font-semibold text-gray-800 dark:text-white">Hired</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Successfully placed</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Application Statistics */}
                    <div className="mt-8 grid gap-6 md:grid-cols-2">
                        {/* Department-wise Applications */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="mb-6 flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-green-500 shadow-lg">
                                        <Briefcase className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Applications by Department</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Distribution across departments</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { department: 'Medical', count: 89, percentage: 38, color: 'from-blue-500 to-cyan-500' },
                                        { department: 'Nursing', count: 67, percentage: 29, color: 'from-green-500 to-emerald-500' },
                                        { department: 'IT & Systems', count: 45, percentage: 19, color: 'from-purple-500 to-pink-500' },
                                        { department: 'Finance & HR', count: 33, percentage: 14, color: 'from-orange-500 to-red-500' },
                                    ].map((dept, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${dept.color}`}></div>
                                                <span className="text-sm font-medium text-gray-800 dark:text-white">{dept.department}</span>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-sm font-semibold text-gray-800 dark:text-white">{dept.count}</span>
                                                <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">({dept.percentage}%)</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Application Status */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="mb-6 flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg">
                                        <CheckCircle className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Application Status</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Current status breakdown</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { status: 'Pending Review', count: 156, percentage: 67, color: 'from-yellow-500 to-orange-500' },
                                        { status: 'Under Review', count: 45, percentage: 19, color: 'from-blue-500 to-cyan-500' },
                                        { status: 'Shortlisted', count: 18, percentage: 8, color: 'from-green-500 to-emerald-500' },
                                        { status: 'Rejected', count: 15, percentage: 6, color: 'from-red-500 to-pink-500' },
                                    ].map((status, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${status.color}`}></div>
                                                <span className="text-sm font-medium text-gray-800 dark:text-white">{status.status}</span>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-sm font-semibold text-gray-800 dark:text-white">{status.count}</span>
                                                <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">({status.percentage}%)</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Pagination */}
                    <div className="mt-8 flex items-center justify-between">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Showing 1 to 6 of 12 results</p>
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
