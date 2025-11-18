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
    Upload,
    Save,
    Send
} from 'lucide-react';

interface Supervisor {
    id: number;
    name: string;
    email: string;
}

export default function TaskReportsCreate() {
    const { reportMonth, supervisor, myEmployee, auth } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [formData, setFormData] = useState({
        title: '',
        content: ''
    });
    
    const [errors, setErrors] = useState({
        title: '',
        content: ''
    });

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
        
        // Clear error when user starts typing
        if (errors[field as keyof typeof errors]) {
            setErrors(prev => ({
                ...prev,
                [field]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {
            title: '',
            content: ''
        };
        
        let isValid = true;
        
        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
            isValid = false;
        }
        
        if (!formData.content.trim()) {
            newErrors.content = 'Report content is required';
            isValid = false;
        }
        
        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        router.post(route('tasks.reports.store'), formData, {
            onSuccess: () => {
                // Success message will come from the backend
            },
            onError: (errors) => {
                // Handle validation errors from backend
                console.error('Form submission error:', errors);
            }
        });
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Monthly Reports', href: route('tasks.reports.index') },
        { title: 'Create Report', href: route('tasks.reports.create') }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Monthly Task Report - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="reports"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                        <div className="max-w-4xl mx-auto">
                            {/* Header */}
                            <div className="mb-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                        <FileText className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                            Create Monthly Report
                                        </h1>
                                        <p className="text-gray-600 dark:text-gray-400">
                                            Submit your monthly task report for {reportMonth}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Report Form */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Report Details</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                                        Please fill in the details for your monthly report
                                    </p>
                                </div>
                                
                                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                <div className="flex items-center gap-2">
                                                    <FileText className="h-4 w-4" />
                                                    Report Title *
                                                </div>
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.title}
                                                onChange={(e) => handleInputChange('title', e.target.value)}
                                                className={`w-full rounded-xl border ${errors.title ? 'border-red-300' : 'border-gray-300'} bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-blue-500`}
                                                placeholder="Monthly Task Report - September 2025"
                                            />
                                            {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="h-4 w-4" />
                                                    Report Period
                                                </div>
                                            </label>
                                            <div className="px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl text-gray-900 dark:text-white">
                                                {reportMonth}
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
                                        />
                                        {errors.content && <p className="mt-1 text-sm text-red-600">{errors.content}</p>}
                                        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                            Please provide a comprehensive summary of your work during this period.
                                        </p>
                                    </div>

                                    {/* Reminder */}
                                    <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6 shadow-xl dark:border-blue-800 dark:bg-blue-900/20">
                                        <div className="flex items-start gap-3">
                                            <AlertTriangle className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                                            <div>
                                                <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">
                                                    Important Information
                                                </h3>
                                                <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                                                    This report will be saved as a draft. You can continue editing it until you're ready to submit.
                                                    Once submitted, you will not be able to make changes. Your supervisor will review your report and provide feedback.
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center justify-end gap-3">
                                        <Link
                                            href={route('tasks.reports.index')}
                                            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300"
                                        >
                                            Cancel
                                        </Link>
                                        
                                        <button
                                            type="submit"
                                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                                        >
                                            <Save className="h-4 w-4" />
                                            Save Draft
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}