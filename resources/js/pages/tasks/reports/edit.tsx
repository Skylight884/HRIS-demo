import React, { useState } from 'react';
import { Head, usePage, router, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    FileText,
    ArrowLeft,
    Save,
    Send,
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

export default function EditTaskReport() {
    const { report, supervisor, myEmployee, auth } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [formData, setFormData] = useState({
        title: report.title,
        content: report.content
    });

    const [errors, setErrors] = useState({
        title: '',
        content: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Basic validation
        const newErrors = {
            title: '',
            content: ''
        };
        
        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        }
        
        if (!formData.content.trim()) {
            newErrors.content = 'Report content is required';
        }
        
        if (newErrors.title || newErrors.content) {
            setErrors(newErrors);
            return;
        }
        
        // Submit form to backend
        router.put(route('tasks.reports.update', report.id), {
            title: formData.title,
            content: formData.content
        });
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field as keyof typeof errors]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleSaveDraft = (e: React.FormEvent) => {
        handleSubmit(e);
    };

    const handleSubmitReport = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Basic validation
        const newErrors = {
            title: '',
            content: ''
        };
        
        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        }
        
        if (!formData.content.trim()) {
            newErrors.content = 'Report content is required';
        }
        
        if (newErrors.title || newErrors.content) {
            setErrors(newErrors);
            return;
        }
        
        // Submit report
        router.post(route('tasks.reports.submit', report.id));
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
        { title: 'Monthly Reports', href: route('tasks.reports.index') },
        { title: 'Edit Report', href: route('tasks.reports.edit', report.id) }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Monthly Report - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                <FileText className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                    Edit Monthly Report
                                </h1>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Update your monthly task report for {new Date(report.report_month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                </p>
                            </div>
                        </div>
                        
                        {/* Status Badge */}
                        <div className="flex items-center gap-4 mb-6">
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(report.status)}`}>
                                {getStatusIcon(report.status)}
                                {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                            </span>
                            
                            {report.status !== 'draft' && (
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    {report.status === 'submitted' && report.submitted_at && (
                                        <span>Submitted on {new Date(report.submitted_at).toLocaleDateString()}</span>
                                    )}
                                    {report.status === 'approved' && report.approved_at && (
                                        <span>Approved on {new Date(report.approved_at).toLocaleDateString()}</span>
                                    )}
                                    {report.status === 'rejected' && (
                                        <span>Rejected</span>
                                    )}
                                </div>
                            )}
                        </div>
                        
                        <div className="flex items-center justify-between">
                            <Link
                                href={route('tasks.reports.index')}
                                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white/70 px-4 py-2 text-sm font-semibold text-gray-700 backdrop-blur-sm transition hover:bg-white dark:border-gray-600 dark:bg-gray-800/70 dark:text-gray-300"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Reports
                            </Link>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="max-w-4xl mx-auto">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Report Information */}
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-8 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                    <FileText className="h-6 w-6 text-blue-500" />
                                    Report Details
                                </h2>
                                
                                <div className="grid gap-6">
                                    {/* Report Title */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Report Title *
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.title}
                                            onChange={(e) => handleInputChange('title', e.target.value)}
                                            className={`w-full rounded-xl border ${errors.title ? 'border-red-300' : 'border-gray-300'} bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-blue-500`}
                                            placeholder="Enter report title..."
                                            disabled={report.status !== 'draft'}
                                        />
                                        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                                    </div>

                                    {/* Report Period and Supervisor */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="h-4 w-4" />
                                                    Report Period
                                                </div>
                                            </label>
                                            <div className="px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white">
                                                {new Date(report.report_month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                            </div>
                                        </div>
                                        
                                        {supervisor && (
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                    <div className="flex items-center gap-2">
                                                        <User className="h-4 w-4" />
                                                        Supervisor
                                                    </div>
                                                </label>
                                                <div className="px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white">
                                                    {supervisor.name}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Report Content */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Report Content *
                                        </label>
                                        <textarea
                                            value={formData.content}
                                            onChange={(e) => handleInputChange('content', e.target.value)}
                                            rows={12}
                                            className={`w-full rounded-xl border ${errors.content ? 'border-red-300' : 'border-gray-300'} bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-blue-500`}
                                            placeholder="Please provide a detailed summary of your tasks for this month, including:
- Completed tasks
- In-progress tasks
- Challenges faced
- Upcoming tasks
- Any other relevant information"
                                            disabled={report.status !== 'draft'}
                                        />
                                        {errors.content && <p className="mt-1 text-sm text-red-600">{errors.content}</p>}
                                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                            Please provide a comprehensive summary of your work during this period.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Supervisor Notes (if rejected) */}
                            {report.status === 'rejected' && report.supervisor_notes && (
                                <div className="rounded-2xl border border-red-200 bg-red-50 p-6 shadow-xl dark:border-red-800 dark:bg-red-900/20">
                                    <div className="flex items-start gap-3">
                                        <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5" />
                                        <div>
                                            <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                                                Supervisor Feedback
                                            </h3>
                                            <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                                                {report.supervisor_notes}
                                            </p>
                                            <p className="text-xs text-red-600 dark:text-red-400 mt-2">
                                                Please address the feedback above and resubmit your report.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Reminder */}
                            {report.status === 'draft' && (
                                <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-6 shadow-xl dark:border-yellow-800 dark:bg-yellow-900/20">
                                    <div className="flex items-start gap-3">
                                        <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                                        <div>
                                            <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                                Important Reminder
                                            </h3>
                                            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                                                Please ensure your report is complete and accurate before submitting. 
                                                Once submitted, you will not be able to make changes. 
                                                Your supervisor will review your report and provide feedback.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Actions */}
                            <div className="flex items-center justify-end gap-3">
                                <Link
                                    href={route('tasks.reports.index')}
                                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300"
                                >
                                    Cancel
                                </Link>
                                
                                {report.status === 'draft' && (
                                    <>
                                        <button
                                            type="button"
                                            onClick={handleSaveDraft}
                                            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300"
                                        >
                                            <Save className="h-4 w-4" />
                                            Save Draft
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleSubmitReport}
                                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                                        >
                                            <Send className="h-4 w-4" />
                                            Submit Report
                                        </button>
                                    </>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}