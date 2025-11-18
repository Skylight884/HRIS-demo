import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import {
    Target, 
    ArrowLeft, 
    Save,
    Calendar,
    Users,
    Building,
    AlertCircle
} from 'lucide-react';

interface CreateSasaranMutuProps {
    myEmployee: any;
    auth: {
        user: any;
    };
}

export default function CreateSasaranMutu({ myEmployee, auth }: CreateSasaranMutuProps) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        target: '',
        category: 'medical',
        department: myEmployee?.department || '',
        assigned_to: '',
        deadline: '',
        priority: 'medium'
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/performance/sasaran-mutu', {
            preserveScroll: true,
            onSuccess: () => {
                // Redirect back to sasaran mutu page
            }
        });
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Performance', href: '/performance' },
        { title: 'Sasaran Mutu', href: '/performance/sasaran-mutu' },
        { title: 'Add New Target', href: '/performance/sasaran-mutu/create' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Add New Target - Sasaran Mutu" />
            
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <Link 
                            href="/performance/sasaran-mutu" 
                            className="mb-4 inline-flex items-center text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Sasaran Mutu
                        </Link>

                        <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center">
                                    <Target className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Add New Quality Target</h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Create a new monthly quality target for your department
                                    </p>
                                </div>
                            </div>

                            {myEmployee && (
                                <div className="rounded-lg bg-gray-50 p-4 dark:bg-gray-800/50">
                                    <div className="flex items-center justify-center">
                                        <Users className="mr-3 h-5 w-5 text-gray-500" />
                                        <div className="text-center">
                                            <p className="font-medium text-gray-900 dark:text-white">{myEmployee.name}</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                                {myEmployee.position} • {myEmployee.department}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Form */}
                    <div className="rounded-2xl border border-white/40 bg-white/80 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                        <form onSubmit={handleSubmit} className="space-y-6 p-8">
                            {/* Basic Information */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <label htmlFor="title" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Target Title *
                                    </label>
                                    <input
                                        type="text"
                                        id="title"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        placeholder="e.g., Patient Satisfaction Rate"
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                        required
                                    />
                                    {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                                </div>

                                <div>
                                    <label htmlFor="category" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Category *
                                    </label>
                                    <select
                                        id="category"
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        required
                                    >
                                        <option value="medical">Medical</option>
                                        <option value="corporate">Corporate</option>
                                        <option value="quality">Quality Assurance</option>
                                        <option value="safety">Patient Safety</option>
                                        <option value="efficiency">Operational Efficiency</option>
                                    </select>
                                    {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
                                </div>
                            </div>

                            <div>
                                <label htmlFor="description" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Description *
                                </label>
                                <textarea
                                    id="description"
                                    rows={4}
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Describe the quality target in detail and how it will be measured..."
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                    required
                                />
                                {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                <div>
                                    <label htmlFor="target" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Target Value *
                                    </label>
                                    <input
                                        type="text"
                                        id="target"
                                        value={data.target}
                                        onChange={(e) => setData('target', e.target.value)}
                                        placeholder="e.g., 95%, 4.5/5, 100 patients"
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                        required
                                    />
                                    {errors.target && <p className="mt-1 text-sm text-red-600">{errors.target}</p>}
                                </div>

                                <div>
                                    <label htmlFor="department" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Department *
                                    </label>
                                    <input
                                        type="text"
                                        id="department"
                                        value={data.department}
                                        onChange={(e) => setData('department', e.target.value)}
                                        placeholder="Department name"
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                        required
                                    />
                                    {errors.department && <p className="mt-1 text-sm text-red-600">{errors.department}</p>}
                                </div>

                                <div>
                                    <label htmlFor="priority" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Priority
                                    </label>
                                    <select
                                        id="priority"
                                        value={data.priority}
                                        onChange={(e) => setData('priority', e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                        <option value="critical">Critical</option>
                                    </select>
                                    {errors.priority && <p className="mt-1 text-sm text-red-600">{errors.priority}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <label htmlFor="assigned_to" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Assigned To *
                                    </label>
                                    <input
                                        type="text"
                                        id="assigned_to"
                                        value={data.assigned_to}
                                        onChange={(e) => setData('assigned_to', e.target.value)}
                                        placeholder="e.g., Medical Staff, All Staff, Nursing Team"
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                        required
                                    />
                                    {errors.assigned_to && <p className="mt-1 text-sm text-red-600">{errors.assigned_to}</p>}
                                </div>

                                <div>
                                    <label htmlFor="deadline" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Deadline *
                                    </label>
                                    <input
                                        type="date"
                                        id="deadline"
                                        value={data.deadline}
                                        onChange={(e) => setData('deadline', e.target.value)}
                                        min={new Date().toISOString().split('T')[0]}
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        required
                                    />
                                    {errors.deadline && <p className="mt-1 text-sm text-red-600">{errors.deadline}</p>}
                                </div>
                            </div>

                            {/* Info Box */}
                            <div className="rounded-xl border border-blue-200/60 bg-blue-50/60 p-4 dark:border-blue-700/40 dark:bg-blue-900/20">
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <AlertCircle className="h-5 w-5 text-blue-500" />
                                    </div>
                                    <div className="ml-3">
                                        <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">Quality Target Guidelines</h3>
                                        <div className="mt-2 text-sm text-blue-700 dark:text-blue-300">
                                            <ul className="list-inside list-disc space-y-1">
                                                <li>Quality targets should be specific, measurable, and achievable within the monthly timeframe</li>
                                                <li>Consider patient safety, satisfaction, and operational efficiency when setting targets</li>
                                                <li>Ensure targets align with hospital standards and regulatory requirements</li>
                                                <li>Regular monitoring and progress updates are essential for successful implementation</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Buttons */}
                            <div className="flex justify-end space-x-4">
                                <Link
                                    href="/performance/sasaran-mutu"
                                    className="rounded-xl border border-gray-300/60 bg-white/70 px-6 py-3 text-sm font-semibold text-gray-700 backdrop-blur-sm transition hover:bg-white dark:border-gray-600/40 dark:bg-transparent dark:text-gray-300"
                                >
                                    Cancel
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-xl bg-gradient-to-r from-green-600 to-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <Save className="mr-2 h-4 w-4 inline" />
                                    {processing ? 'Creating Target...' : 'Create Quality Target'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}