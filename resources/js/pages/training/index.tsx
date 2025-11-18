import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Award, CheckCircle, Clock, GraduationCap, MoreHorizontal, Plus, Search, User, Users } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Training & Development',
        href: '/training',
    },
];

export default function Training({ trainingPrograms, stats }: any) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pelatihan & Pengembangan - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-[#0a1826] dark:to-[#101c2c]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Enhanced Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <GraduationCap className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Training & Development</h1>
                                    <p className="text-gray-600 dark:text-gray-400">Manage employee training programs and development</p>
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
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Programs</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{stats?.totalPrograms || 0}</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">{stats?.activePrograms || 0} active</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <GraduationCap className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Enrollments</p>
                                    <p className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{stats?.totalEnrollments || 0}</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">{stats?.inProgressEnrollments || 0} in progress</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <Users className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{stats?.completedEnrollments || 0}</span>
                                    </p>
                                    <p className="text-xs text-blue-600 dark:text-blue-400">{stats?.completionRate || 0}% rate</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <CheckCircle className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 to-green-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Certificates</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">{stats?.certificatesIssued || 0}</span>
                                    </p>
                                    <p className="text-xs text-blue-600 dark:text-blue-400">
                                        {stats?.internalPrograms || 0} internal, {stats?.externalPrograms || 0} external
                                    </p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Award className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Training Programs Section */}
                    <div className="mb-8">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Training Programs</h2>
                            <button className="group hover:shadow-3xl relative transform overflow-hidden rounded-xl border-0 bg-gradient-to-br from-blue-600 to-green-600 px-6 py-3 text-sm font-bold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:from-blue-700 hover:to-green-700">
                                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                                <div className="relative flex items-center gap-2">
                                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                                        <Plus className="h-3 w-3 text-white" />
                                    </div>
                                    <span>Add New Program</span>
                                </div>
                            </button>
                        </div>

                        {/* Filters */}
                        <div className="mb-6 flex flex-wrap gap-4">
                            <select className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white">
                                <option value="">All Types</option>
                                <option value="internal">Internal (Hospital)</option>
                                <option value="external">External (Third Party)</option>
                            </select>
                            <select className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white">
                                <option value="">All Status</option>
                                <option value="upcoming">Upcoming</option>
                                <option value="ongoing">Ongoing</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                            <div className="relative">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search programs..."
                                    className="rounded-lg border border-gray-300 bg-white py-2 pr-4 pl-10 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                />
                            </div>
                        </div>

                        {/* Training Programs Grid - 4 Columns for Compact Layout */}
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {trainingPrograms && trainingPrograms.length > 0 ? (
                                trainingPrograms.map((program: any) => (
                                    <div
                                        key={program.id}
                                        className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-xl backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-gray-500/5 to-blue-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                                        <div className="relative p-4">
                                            {/* Header with Icon and Status */}
                                            <div className="mb-3 flex items-start justify-between">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                                    <GraduationCap className="h-5 w-5 text-white" />
                                                </div>
                                                <div className="flex flex-col items-end gap-1">
                                                    <span
                                                        className={`rounded-full px-2 py-1 text-xs font-semibold text-white shadow-lg ${
                                                            program.type === 'internal' ? 'bg-blue-500' : 'bg-purple-500'
                                                        }`}
                                                    >
                                                        {program.type === 'internal' ? 'Internal' : 'External'}
                                                    </span>
                                                    <span
                                                        className={`rounded-full px-2 py-1 text-xs font-semibold text-white shadow-lg ${
                                                            program.status === 'upcoming'
                                                                ? 'bg-yellow-500'
                                                                : program.status === 'ongoing'
                                                                  ? 'bg-green-500'
                                                                  : program.status === 'completed'
                                                                    ? 'bg-blue-500'
                                                                    : 'bg-red-500'
                                                        }`}
                                                    >
                                                        {program.status}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Title and Description */}
                                            <div className="mb-3">
                                                <h3 className="mb-2 line-clamp-2 font-semibold text-gray-800 dark:text-gray-200">{program.title}</h3>
                                                <p className="line-clamp-2 text-xs text-gray-600 dark:text-gray-400">{program.description}</p>
                                            </div>

                                            {/* Program Details */}
                                            <div className="mb-3 space-y-2 text-xs">
                                                <div className="flex items-center gap-2">
                                                    <User className="h-3 w-3 text-gray-400" />
                                                    <span className="text-gray-600 dark:text-gray-400">{program.provider}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Clock className="h-3 w-3 text-gray-400" />
                                                    <span className="text-gray-600 dark:text-gray-400">
                                                        {program.start_date && program.end_date
                                                            ? `${new Date(program.start_date).toLocaleDateString('id-ID')} - ${new Date(program.end_date).toLocaleDateString('id-ID')}`
                                                            : 'TBD'}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Users className="h-3 w-3 text-gray-400" />
                                                    <span className="text-gray-600 dark:text-gray-400">{program.capacity || 0} participants</span>
                                                </div>
                                                {program.cost_per_participant > 0 && (
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-gray-400">💰</span>
                                                        <span className="text-gray-600 dark:text-gray-400">
                                                            Rp {program.cost_per_participant?.toLocaleString('id-ID')}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex items-center justify-between">
                                                <button className="group transform rounded-lg bg-gradient-to-br from-blue-500 to-green-500 px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                    View Details
                                                </button>
                                                <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                    Edit
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-full py-12 text-center">
                                    <GraduationCap className="mx-auto mb-4 h-16 w-16 text-gray-400" />
                                    <h3 className="mb-2 text-lg font-semibold text-gray-800 dark:text-white">No training programs found</h3>
                                    <p className="text-gray-600 dark:text-gray-400">Create your first training program to get started.</p>
                                </div>
                            )}
                        </div>

                        {/* Skill Development Analytics & Employee Progress */}
                        <div className="mb-8 grid gap-6 md:grid-cols-2">
                            {/* Skill Development Analytics */}
                            <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 to-blue-500/5"></div>
                                <div className="relative p-6">
                                    <div className="mb-6 flex items-center space-x-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                            <Award className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800 dark:text-white">Skill Development Analytics</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Top skills improved this quarter</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {[
                                            { skill: 'Ophthalmic Surgery', percent: 38, color: 'from-blue-500 to-cyan-500' },
                                            { skill: 'Patient Communication', percent: 27, color: 'from-green-500 to-emerald-500' },
                                            { skill: 'Emergency Response', percent: 19, color: 'from-blue-500 to-green-500' },
                                            { skill: 'Data Analysis', percent: 11, color: 'from-blue-500 to-green-500' },
                                            { skill: 'Leadership', percent: 5, color: 'from-blue-500 to-green-500' },
                                        ].map((item, idx) => (
                                            <div key={idx}>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm text-gray-600 dark:text-gray-400">{item.skill}</span>
                                                    <span className="text-sm font-bold text-gray-800 dark:text-white">{item.percent}%</span>
                                                </div>
                                                <div className="h-2 w-full rounded-full bg-gradient-to-r dark:from-green-400 dark:to-blue-400">
                                                    <div
                                                        className={`h-2 rounded-full bg-gradient-to-r ${item.color}`}
                                                        style={{ width: `${item.percent}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Employee Progress Overview */}
                            <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                                <div className="relative p-6">
                                    <div className="mb-6 flex items-center space-x-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                            <CheckCircle className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800 dark:text-white">Employee Progress Overview</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Completion rates & top performers</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Avg. Completion Rate</span>
                                            <span className="text-sm font-bold text-green-600 dark:text-green-400">82.5%</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Top Performer</span>
                                            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">Dr. Sarah Wilson</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Most Improved</span>
                                            <span className="text-sm font-bold text-green-600 dark:text-green-400">Nurse Alex Rodriguez</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Avg. Time to Complete</span>
                                            <span className="text-sm font-bold text-gray-800 dark:text-white">3.2 weeks</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Upcoming Sessions & Recent Completions */}
                        <div className="mb-8 grid gap-6 md:grid-cols-2">
                            {/* Upcoming Sessions */}
                            <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>
                                <div className="relative p-6">
                                    <div className="mb-6 flex items-center space-x-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                            <Clock className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800 dark:text-white">Upcoming Sessions</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Next 7 days</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {[
                                            {
                                                name: 'Emergency Response',
                                                date: '2024-07-10',
                                                time: '09:00',
                                                instructor: 'Nurse Sarah Wilson',
                                                color: 'from-blue-500 to-green-500',
                                            },
                                            {
                                                name: 'Advanced Ophthalmology',
                                                date: '2024-07-12',
                                                time: '13:00',
                                                instructor: 'Dr. Sarah Wilson',
                                                color: 'from-blue-500 to-cyan-500',
                                            },
                                            {
                                                name: 'Hospital Management',
                                                date: '2024-07-13',
                                                time: '10:00',
                                                instructor: 'Dr. John Doe',
                                                color: 'from-green-500 to-emerald-500',
                                            },
                                            {
                                                name: 'Medical Equipment Training',
                                                date: '2024-07-15',
                                                time: '15:00',
                                                instructor: 'IT Manager',
                                                color: 'from-blue-500 to-green-500',
                                            },
                                        ].map((session, idx) => (
                                            <div key={idx} className="flex items-center space-x-3">
                                                <div
                                                    className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${session.color} shadow-lg`}
                                                >
                                                    <Clock className="h-4 w-4 text-white" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-sm font-semibold text-gray-800 dark:text-white">{session.name}</h4>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                                        {session.date} • {session.time} • {session.instructor}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Recent Completions */}
                            <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                                <div className="relative p-6">
                                    <div className="mb-6 flex items-center space-x-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                            <CheckCircle className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800 dark:text-white">Recent Completions</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Last 7 days</p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {[
                                            {
                                                name: 'LASIK Surgery Certification',
                                                user: 'Dr. Lisa Brown',
                                                date: '2024-07-03',
                                                color: 'from-green-500 to-emerald-500',
                                            },
                                            {
                                                name: 'Cataract Surgery Training',
                                                user: 'Dr. Mike Johnson',
                                                date: '2024-07-04',
                                                color: 'from-blue-500 to-green-500',
                                            },
                                            {
                                                name: 'Hospital Management',
                                                user: 'Dr. John Doe',
                                                date: '2024-07-05',
                                                color: 'from-blue-500 to-green-500',
                                            },
                                            {
                                                name: 'Emergency Response',
                                                user: 'Nurse Alex Rodriguez',
                                                date: '2024-07-06',
                                                color: 'from-blue-500 to-cyan-500',
                                            },
                                        ].map((comp, idx) => (
                                            <div key={idx} className="flex items-center space-x-3">
                                                <div
                                                    className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${comp.color} shadow-lg`}
                                                >
                                                    <CheckCircle className="h-4 w-4 text-white" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-sm font-semibold text-gray-800 dark:text-white">{comp.name}</h4>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                                        {comp.user} • {comp.date}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Popular Courses */}
                        <div className="mb-8 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="mb-6 flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                        <GraduationCap className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Popular Courses</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Most enrolled this quarter</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { name: 'Advanced Ophthalmology', students: 45, color: 'from-blue-500 to-cyan-500' },
                                        { name: 'Emergency Response', students: 56, color: 'from-orange-500 to-yellow-500' },
                                        { name: 'Medical Equipment Training', students: 42, color: 'from-indigo-500 to-blue-500' },
                                        { name: 'LASIK Surgery Certification', students: 28, color: 'from-green-500 to-emerald-500' },
                                    ].map((course, idx) => (
                                        <div key={idx} className="flex items-center space-x-3">
                                            <div
                                                className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${course.color} shadow-lg`}
                                            >
                                                <GraduationCap className="h-4 w-4 text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-sm font-semibold text-gray-800 dark:text-white">{course.name}</h4>
                                            </div>
                                            <span className="text-xs text-gray-500 dark:text-gray-400">{course.students} students</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Enhanced Training Program Cards */}
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    name: 'Advanced Ophthalmology',
                                    category: 'Medical Training',
                                    instructor: 'Dr. Sarah Wilson',
                                    duration: '6 months',
                                    students: 45,
                                    status: 'Active',
                                    avatar: 'AO',
                                    color: 'from-blue-500 to-cyan-500',
                                    statusColor: 'from-green-500 to-emerald-500',
                                },
                                {
                                    name: 'LASIK Surgery Certification',
                                    category: 'Certification',
                                    instructor: 'Dr. Lisa Brown',
                                    duration: '3 months',
                                    students: 28,
                                    status: 'Active',
                                    avatar: 'LC',
                                    color: 'from-green-500 to-emerald-500',
                                    statusColor: 'from-green-500 to-emerald-500',
                                },
                                {
                                    name: 'Cataract Surgery Training',
                                    category: 'Medical Training',
                                    instructor: 'Dr. Mike Johnson',
                                    duration: '4 months',
                                    students: 32,
                                    status: 'Active',
                                    avatar: 'CT',
                                    color: 'from-purple-500 to-pink-500',
                                    statusColor: 'from-green-500 to-emerald-500',
                                },
                                {
                                    name: 'Hospital Management',
                                    category: 'Leadership',
                                    instructor: 'Dr. John Doe',
                                    duration: '2 months',
                                    students: 18,
                                    status: 'Active',
                                    avatar: 'HM',
                                    color: 'from-orange-500 to-red-500',
                                    statusColor: 'from-green-500 to-emerald-500',
                                },
                                {
                                    name: 'Emergency Response',
                                    category: 'Technical Skills',
                                    instructor: 'Nurse Sarah Wilson',
                                    duration: '1 month',
                                    students: 56,
                                    status: 'Active',
                                    avatar: 'ER',
                                    color: 'from-teal-500 to-green-500',
                                    statusColor: 'from-green-500 to-emerald-500',
                                },
                                {
                                    name: 'Medical Equipment Training',
                                    category: 'Technical Skills',
                                    instructor: 'IT Manager',
                                    duration: '2 weeks',
                                    students: 42,
                                    status: 'Active',
                                    avatar: 'ME',
                                    color: 'from-blue-500 to-cyan-500',
                                    statusColor: 'from-green-500 to-emerald-500',
                                },
                            ].map((program, index) => (
                                <div
                                    key={index}
                                    className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-xl backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-gray-500/5 to-blue-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                                    <div className="relative p-6">
                                        <div className="mb-4 flex items-start justify-between">
                                            <div className="flex items-center space-x-3">
                                                <div
                                                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${program.color} shadow-lg`}
                                                >
                                                    <span className="text-sm font-bold text-white">{program.avatar}</span>
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-gray-800 dark:text-gray-200">{program.name}</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">{program.category}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span
                                                    className={`rounded-full bg-gradient-to-r ${program.statusColor} px-3 py-1 text-xs font-semibold text-white shadow-lg`}
                                                >
                                                    {program.status}
                                                </span>
                                                <button className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex items-center space-x-2">
                                                <User className="h-4 w-4 text-gray-400" />
                                                <span className="text-sm text-gray-600 dark:text-gray-400">Instructor: {program.instructor}</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Clock className="h-4 w-4 text-gray-400" />
                                                <span className="text-sm text-gray-600 dark:text-gray-400">Duration: {program.duration}</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Users className="h-4 w-4 text-gray-400" />
                                                <span className="text-sm text-gray-600 dark:text-gray-400">Students: {program.students}</span>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between">
                                            <button className="group transform rounded-lg bg-gradient-to-br from-blue-500 to-green-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                View Details
                                            </button>
                                            <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                                Edit
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Enhanced Pagination */}
                        <div className="mt-8 flex items-center justify-between">
                            <p className="text-sm text-gray-600 dark:text-gray-400">Showing 1 to 6 of 8 results</p>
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
            </div>
        </AppLayout>
    );
}
