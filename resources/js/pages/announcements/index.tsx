import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { AlertTriangle, Calendar, CheckCircle, Download, FileText, Filter, Megaphone, MoreHorizontal, Plus, Search, Tag, User } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Announcements & Memos',
        href: '/announcements',
    },
];

export default function Announcements() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pengumuman & Memo - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#0a1826] dark:via-[#101c2c] dark:to-[#0a1826]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Enhanced Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Megaphone className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Announcements & Memos</h1>
                                    <p className="text-gray-600 dark:text-gray-400">Stay updated with important announcements and memos</p>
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
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Announcements</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">156</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">+12 this month</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Megaphone className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                                    <p className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">89</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">Currently active</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <CheckCircle className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-orange-50/50 to-yellow-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-orange-800/20 dark:to-yellow-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-orange-500/5 via-yellow-500/5 to-red-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Urgent</p>
                                    <p className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">23</span>
                                    </p>
                                    <p className="text-xs text-orange-600 dark:text-orange-400">High priority</p>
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
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Categories</p>
                                    <p className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">8</span>
                                    </p>
                                    <p className="text-xs text-purple-600 dark:text-purple-400">Different types</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                    <Tag className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Announcements & Memos Info Section */}
                    <div className="mt-8 mb-10 rounded-2xl border border-blue-200/30 bg-gradient-to-br from-blue-50/80 to-green-50/80 p-8 shadow-xl dark:border-blue-700/30 dark:from-blue-900/40 dark:to-green-900/30">
                        <h2 className="mb-4 flex items-center text-2xl font-bold text-gray-900 dark:text-white">
                            <Megaphone className="mr-2 h-6 w-6 text-blue-500 dark:text-blue-400" /> About Announcements & Memos
                        </h2>
                        <p className="mb-4 text-gray-700 dark:text-gray-300">
                            Use announcements and memos to keep your team informed about important updates, policy changes, and events. Types of
                            announcements include:
                        </p>
                        <ul className="mb-6 list-disc pl-6 text-gray-800 dark:text-gray-200">
                            <li>
                                <b>Policy Updates:</b> Changes to HR, safety, or operational policies.
                            </li>
                            <li>
                                <b>Events & Training:</b> Upcoming workshops, seminars, or company events.
                            </li>
                            <li>
                                <b>Emergency Notices:</b> Urgent information requiring immediate attention.
                            </li>
                            <li>
                                <b>General Memos:</b> Routine updates, reminders, and internal news.
                            </li>
                        </ul>
                        <div className="mb-6 flex items-center rounded-xl bg-blue-100/80 p-4 text-blue-900 shadow dark:bg-blue-900/40 dark:text-blue-100">
                            <FileText className="mr-3 h-5 w-5 text-blue-500 dark:text-blue-300" />
                            <span className="font-semibold">Best Practice:</span>
                            <span className="ml-2">
                                Always include a clear subject, concise message, and relevant attachments in your announcements.
                            </span>
                        </div>
                        <div className="rounded-xl bg-green-100/80 p-4 text-green-900 shadow dark:bg-green-900/40 dark:text-green-100">
                            <h3 className="mb-2 font-semibold">Recent Highlights</h3>
                            <ul className="list-disc pl-6">
                                <li>
                                    2024-07-02: <b>New Health Insurance Policy</b> announced
                                </li>
                                <li>
                                    2024-06-28: <b>Fire Drill Training</b> scheduled for all staff
                                </li>
                                <li>
                                    2024-06-25: <b>System Maintenance</b> memo sent to IT department
                                </li>
                            </ul>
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
                                                placeholder="Search announcements..."
                                                className="w-full rounded-xl border border-gray-200 bg-white/80 px-10 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400"
                                            />
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Filter className="h-4 w-4 text-gray-500" />
                                            <select className="rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400">
                                                <option>All Categories</option>
                                                <option>General</option>
                                                <option>Medical</option>
                                                <option>Administrative</option>
                                                <option>Emergency</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button className="group transform rounded-xl bg-gradient-to-br from-blue-500 to-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Plus className="mr-2 inline h-4 w-4" />
                                            New Announcement
                                        </button>
                                        <button className="group transform rounded-xl bg-gradient-to-br from-gray-500 to-gray-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Download className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Announcement Cards */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                title: 'Hospital Policy Update',
                                category: 'Administrative',
                                author: 'HR Department',
                                date: '2024-01-15',
                                priority: 'High',
                                content: 'Updated policies regarding employee benefits and working hours effective immediately.',
                                avatar: 'HP',
                                color: 'from-blue-500 to-cyan-500',
                                priorityColor: 'from-red-500 to-pink-500',
                            },
                            {
                                title: 'Medical Equipment Training',
                                category: 'Medical',
                                author: 'Medical Director',
                                date: '2024-01-12',
                                priority: 'Medium',
                                content: 'Mandatory training session for new medical equipment scheduled for next week.',
                                avatar: 'ME',
                                color: 'from-green-500 to-emerald-500',
                                priorityColor: 'from-orange-500 to-yellow-500',
                            },
                            {
                                title: 'Emergency Protocol Update',
                                category: 'Emergency',
                                author: 'Emergency Team',
                                date: '2024-01-10',
                                priority: 'High',
                                content: 'Updated emergency response protocols for critical situations.',
                                avatar: 'EP',
                                color: 'from-purple-500 to-pink-500',
                                priorityColor: 'from-red-500 to-pink-500',
                            },
                            {
                                title: 'Staff Meeting Schedule',
                                category: 'General',
                                author: 'Management',
                                date: '2024-01-08',
                                priority: 'Low',
                                content: 'Monthly staff meeting schedule for Q1 2024 has been updated.',
                                avatar: 'SM',
                                color: 'from-orange-500 to-red-500',
                                priorityColor: 'from-green-500 to-emerald-500',
                            },
                            {
                                title: 'New Medical Procedures',
                                category: 'Medical',
                                author: 'Dr. Sarah Wilson',
                                date: '2024-01-05',
                                priority: 'Medium',
                                content: 'Introduction of new ophthalmology procedures and protocols.',
                                avatar: 'NP',
                                color: 'from-teal-500 to-green-500',
                                priorityColor: 'from-orange-500 to-yellow-500',
                            },
                            {
                                title: 'IT System Maintenance',
                                category: 'Administrative',
                                author: 'IT Department',
                                date: '2024-01-03',
                                priority: 'Medium',
                                content: 'Scheduled maintenance for hospital IT systems this weekend.',
                                avatar: 'IT',
                                color: 'from-indigo-500 to-blue-500',
                                priorityColor: 'from-orange-500 to-yellow-500',
                            },
                        ].map((announcement, index) => (
                            <div
                                key={index}
                                className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-xl backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                                <div className="relative p-6">
                                    <div className="mb-4 flex items-start justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div
                                                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${announcement.color} shadow-lg`}
                                            >
                                                <span className="text-sm font-bold text-white">{announcement.avatar}</span>
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-800 dark:text-gray-200">{announcement.title}</h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">{announcement.category}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <span
                                                className={`rounded-full bg-gradient-to-r ${announcement.priorityColor} px-3 py-1 text-xs font-semibold text-white shadow-lg`}
                                            >
                                                {announcement.priority}
                                            </span>
                                            <button className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center space-x-2">
                                            <User className="h-4 w-4 text-gray-400" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Author: {announcement.author}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Calendar className="h-4 w-4 text-gray-400" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Date: {announcement.date}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <FileText className="h-4 w-4 text-gray-400" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">{announcement.content}</span>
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
                        <p className="text-sm text-gray-600 dark:text-gray-400">Showing 1 to 6 of 156 results</p>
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
