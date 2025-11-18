import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Clock, Settings } from 'lucide-react';

export default function ManualEntryManager() {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Attendance', href: '/attendance' },
        { title: 'Manual Entry Manager', href: '/attendance/manual-entry-manager' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manual Entry Manager - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    <div className="mb-8">
                        <div className="flex items-center space-x-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                <Settings className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Manual Entry Manager</h1>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Manage manual attendance entries and corrections
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/40 bg-white/80 p-8 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                        <div className="text-center py-12">
                            <Clock className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Manual attendance entry management tools will be available here.
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-500">
                                This feature is coming soon.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}