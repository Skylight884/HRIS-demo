import React, { useState } from 'react';
import { Head, usePage, router, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    FileText,
    Plus,
    Search,
    Filter,
    Edit,
    Eye,
    Calendar,
    User,
    CheckCircle,
    Clock,
    XCircle,
    AlertTriangle,
    Download,
    Upload
} from 'lucide-react';

interface Report {
    id: number;
    title: string;
    content: string;
    user_id: number;
    supervisor_id: number | null;
    report_month: string;
    status: 'draft' | 'submitted' | 'approved' | 'rejected';
    submitted_at: string | null;
    approved_at: string | null;
    supervisor_notes: string | null;
    created_at: string;
    updated_at: string;
    user: {
        id: number;
        name: string;
        email: string;
    };
    supervisor: {
        id: number;
        name: string;
        email: string;
    } | null;
}

export default function TaskReportsIndex() {
    const { reports, myEmployee, auth } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'draft': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
            case 'submitted': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
            case 'approved': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
            case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'draft': return <FileText className="h-4 w-4" />;
            case 'submitted': return <Clock className="h-4 w-4" />;
            case 'approved': return <CheckCircle className="h-4 w-4" />;
            case 'rejected': return <XCircle className="h-4 w-4" />;
            default: return <FileText className="h-4 w-4" />;
        }
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Monthly Reports', href: route('tasks.reports.index') }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Monthly Task Reports - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="reports"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                <FileText className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                    Monthly Task Reports
                                </h1>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Manage and submit your monthly task reports
                                </p>
                            </div>
                        </div>
                        
                        {/* Controls */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search reports..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white/80 dark:bg-gray-800/80 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm transition-all duration-200 shadow-sm"
                                />
                            </div>
                            <select 
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white/80 dark:bg-gray-800/80 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent backdrop-blur-sm transition-all duration-200 shadow-sm min-w-[140px]"
                            >
                                <option value="all">All Status</option>
                                <option value="draft">Draft</option>
                                <option value="submitted">Submitted</option>
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                            </select>
                            <Link
                                href={route('tasks.reports.create')}
                                className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                New Report
                            </Link>
                        </div>
                    </div>

                    {/* Reports List */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Your Monthly Reports</h2>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                                {reports.data.length} reports found
                            </p>
                        </div>
                        
                        <div className="p-6">
                            {reports.data.length > 0 ? (
                                <div className="space-y-4">
                                    {reports.data.map((report: Report) => (
                                        <div key={report.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                                            {report.title}
                                                        </h3>
                                                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                                                            {getStatusIcon(report.status)}
                                                            {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                                                        </span>
                                                    </div>
                                                    
                                                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                                                        <div className="flex items-center gap-1">
                                                            <Calendar className="h-4 w-4" />
                                                            <span>{new Date(report.report_month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                                                        </div>
                                                        <div className="flex items-center gap-1">
                                                            <User className="h-4 w-4" />
                                                            <span>{report.user.name}</span>
                                                        </div>
                                                        {report.supervisor && (
                                                            <div className="flex items-center gap-1">
                                                                <User className="h-4 w-4" />
                                                                <span>Supervisor: {report.supervisor.name}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    
                                                    <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-2">
                                                        {report.content.substring(0, 150)}...
                                                    </p>
                                                </div>
                                                
                                                <div className="flex items-center gap-2 ml-4">
                                                    {report.status === 'draft' && (
                                                        <Link
                                                            href={route('tasks.reports.edit', report.id)}
                                                            className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                                            title="Edit Report"
                                                        >
                                                            <Edit className="h-4 w-4" />
                                                        </Link>
                                                    )}
                                                    <Link
                                                        href={route('tasks.reports.edit', report.id)}
                                                        className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                                        title="View Report"
                                                    >
                                                        <Eye className="h-4 w-4" />
                                                    </Link>
                                                </div>
                                            </div>
                                            
                                            {report.status === 'rejected' && report.supervisor_notes && (
                                                <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                                                    <div className="flex items-start gap-2">
                                                        <AlertTriangle className="h-4 w-4 text-red-600 dark:text-red-400 mt-0.5" />
                                                        <div>
                                                            <h4 className="text-sm font-medium text-red-800 dark:text-red-200">Supervisor Notes</h4>
                                                            <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                                                                {report.supervisor_notes}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No reports found</h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                                        Get started by creating your first monthly report.
                                    </p>
                                    <Link
                                        href={route('tasks.reports.create')}
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-200"
                                    >
                                        <Plus className="h-5 w-5" />
                                        Create Report
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </AppLayout>
    );
}
