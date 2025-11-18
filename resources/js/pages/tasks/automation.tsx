import React from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';

export default function Automation() {
    const { myEmployee, auth } = usePage().props as any;

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Automation', href: route('tasks.automation') },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Task Automation - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="automation"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                    </svg>
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                        Task Automation
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Automate repetitive tasks and workflows
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-8">
                            <div className="text-center py-12">
                                <div className="mx-auto h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-6">
                                    <svg className="h-8 w-8 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                    Task Automation
                                </h2>
                                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
                                    This is the Automation page. Here you will be able to configure automated workflows, 
                                    set up recurring tasks, and manage automation rules for your team's productivity.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
                                    <div 
                                        className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all duration-200"
                                        onClick={() => router.visit('/tasks/automation/create')}
                                    >
                                        <div className="h-12 w-12 rounded-lg bg-blue-500 flex items-center justify-center mb-4 mx-auto">
                                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Create Automation</h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                                            Set up new automated workflows and recurring tasks
                                        </p>
                                    </div>
                                    <div 
                                        className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all duration-200"
                                        onClick={() => router.visit('/tasks/automation/rules')}
                                    >
                                        <div className="h-12 w-12 rounded-lg bg-green-500 flex items-center justify-center mb-4 mx-auto">
                                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                            </svg>
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Manage Rules</h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                                            Configure automation rules and conditions
                                        </p>
                                    </div>
                                    <div 
                                        className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all duration-200"
                                        onClick={() => router.visit('/tasks/automation/performance')}
                                    >
                                        <div className="h-12 w-12 rounded-lg bg-purple-500 flex items-center justify-center mb-4 mx-auto">
                                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Monitor Performance</h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                                            Track automation effectiveness and metrics
                                        </p>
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