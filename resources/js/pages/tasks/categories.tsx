import React from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';

export default function Categories() {
    const { myEmployee, auth } = usePage().props as any;

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Categories', href: route('tasks.categories') },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Task Categories - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="categories"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                        Task Categories
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Organize and manage task categories
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-8">
                            <div className="text-center py-12">
                                <div className="mx-auto h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-6">
                                    <svg className="h-8 w-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                    Task Categories
                                </h2>
                                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
                                    This is the Categories page. Here you will be able to create, edit, and organize 
                                    task categories to better classify and filter your team's work.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
                                    <div 
                                        className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all duration-200"
                                        onClick={() => router.visit('/tasks/categories/create')}
                                    >
                                        <div className="h-12 w-12 rounded-lg bg-blue-500 flex items-center justify-center mb-4 mx-auto">
                                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Create Category</h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                                            Add new task categories for better organization
                                        </p>
                                    </div>
                                    <div 
                                        className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all duration-200"
                                        onClick={() => router.visit('/tasks/categories/edit')}
                                    >
                                        <div className="h-12 w-12 rounded-lg bg-purple-500 flex items-center justify-center mb-4 mx-auto">
                                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Edit Categories</h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                                            Modify existing categories and their properties
                                        </p>
                                    </div>
                                    <div 
                                        className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all duration-200"
                                        onClick={() => router.visit('/tasks/categories/hierarchy')}
                                    >
                                        <div className="h-12 w-12 rounded-lg bg-green-500 flex items-center justify-center mb-4 mx-auto">
                                            <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Manage Hierarchy</h3>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                                            Organize categories in a hierarchical structure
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