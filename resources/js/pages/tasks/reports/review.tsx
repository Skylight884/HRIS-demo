import React, { useState } from 'react';
import { Head, usePage, router, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    FileText,
    ArrowLeft,
    Check,
    X,
    Calendar,
    User,
    AlertTriangle,
    CheckCircle,
    Clock,
    XCircle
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

export default function ReviewTaskReport() {
    const { report, myEmployee, auth } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [reviewData, setReviewData] = useState({
        supervisor_notes: report.supervisor_notes || ''
    });

    const [errors, setErrors] = useState({
        supervisor_notes: ''
    });

    const [isApproving, setIsApproving] = useState(false);
    const [isRejecting, setIsRejecting] = useState(false);

    const handleApprove = (e: React.FormEvent) => {
        e.preventDefault();
        setIsApproving(true);
        
        router.post(route('tasks.reports.supervisor.approve', report.id), {
            supervisor_notes: reviewData.supervisor_notes
        }, {
            onFinish: () => setIsApproving(false)
        });
    };

    const handleReject = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Validation for rejection
        if (!reviewData.supervisor_notes.trim()) {
            setErrors({ supervisor_notes: 'Feedback is required when rejecting a report' });
            return;
        }
        
        setIsRejecting(true);
        
        router.post(route('tasks.reports.supervisor.reject', report.id), {
            supervisor_notes: reviewData.supervisor_notes
        }, {
            onFinish: () => setIsRejecting(false)
        });
    };

    const handleNotesChange = (value: string) => {
        setReviewData(prev => ({ ...prev, supervisor_notes: value }));
        if (errors.supervisor_notes) {
            setErrors(prev => ({ ...prev, supervisor_notes: '' }));
        }
    };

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
        { title: 'Supervisor Reports', href: route('tasks.reports.supervisor') },
        { title: 'Review Report', href: route('tasks.reports.supervisor.review', report.id) }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Review Task Report - HRIS Rumah Sakit Mata" />
            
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
                                    Review Task Report
                                </h1>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Review report submitted by {report.user.name}
                                </p>
                            </div>
                        </div>
                        
                        {/* Status Badge */}
                        <div className="flex items-center gap-4 mb-6">
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(report.status)}`}>
                                {getStatusIcon(report.status)}
                                {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                            </span>
                            
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                                {report.submitted_at && (
                                    <span>Submitted on {new Date(report.submitted_at).toLocaleDateString()}</span>
                                )}
                            </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                            <Link
                                href={route('tasks.reports.supervisor')}
                                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white/70 px-4 py-2 text-sm font-semibold text-gray-700 backdrop-blur-sm transition hover:bg-white dark:border-gray-600 dark:bg-gray-800/70 dark:text-gray-300"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Reports
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Report Content */}
                        <div className="lg:col-span-2">
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-8 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                    <FileText className="h-6 w-6 text-blue-500" />
                                    Report Details
                                </h2>
                                
                                <div className="space-y-6">
                                    {/* Report Title */}
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                            {report.title}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                                            <div className="flex items-center gap-1">
                                                <User className="h-4 w-4" />
                                                <span>{report.user.name}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Calendar className="h-4 w-4" />
                                                <span>{new Date(report.report_month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Report Content */}
                                    <div>
                                        <h4 className="text-md font-medium text-gray-900 dark:text-white mb-3">
                                            Report Content
                                        </h4>
                                        <div className="prose prose-gray dark:prose-invert max-w-none bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6">
                                            <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200">
                                                {report.content}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Review Panel */}
                        <div>
                            <div className="sticky top-8">
                                <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                        <User className="h-5 w-5 text-blue-500" />
                                        Review Report
                                    </h2>
                                    
                                    <form className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Feedback
                                            </label>
                                            <textarea
                                                value={reviewData.supervisor_notes}
                                                onChange={(e) => handleNotesChange(e.target.value)}
                                                rows={6}
                                                className={`w-full rounded-xl border ${errors.supervisor_notes ? 'border-red-300' : 'border-gray-300'} bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-blue-500`}
                                                placeholder="Provide feedback to the employee about their report..."
                                            />
                                            {errors.supervisor_notes && <p className="mt-1 text-sm text-red-600">{errors.supervisor_notes}</p>}
                                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                                Your feedback will be visible to the employee.
                                            </p>
                                        </div>
                                        
                                        <div className="flex flex-col gap-3">
                                            <button
                                                type="button"
                                                onClick={handleApprove}
                                                disabled={isApproving}
                                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl disabled:opacity-50"
                                            >
                                                {isApproving ? (
                                                    <>
                                                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                                        Approving...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Check className="h-4 w-4" />
                                                        Approve Report
                                                    </>
                                                )}
                                            </button>
                                            
                                            <button
                                                type="button"
                                                onClick={handleReject}
                                                disabled={isRejecting}
                                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl disabled:opacity-50"
                                            >
                                                {isRejecting ? (
                                                    <>
                                                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                                        Rejecting...
                                                    </>
                                                ) : (
                                                    <>
                                                        <X className="h-4 w-4" />
                                                        Request Revisions
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                                
                                {/* Reminder */}
                                <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-4 mt-6 shadow-xl dark:border-yellow-800 dark:bg-yellow-900/20">
                                    <div className="flex items-start gap-3">
                                        <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                                        <div>
                                            <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                                Review Guidelines
                                            </h3>
                                            <ul className="text-sm text-yellow-700 dark:text-yellow-300 mt-1 list-disc list-inside space-y-1">
                                                <li>Provide constructive feedback</li>
                                                <li>Highlight strengths and areas for improvement</li>
                                                <li>Be specific and actionable in your comments</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}