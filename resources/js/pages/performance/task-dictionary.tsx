import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskDictionary from '@/components/task-dictionary';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Performance', href: '/performance' },
    { title: 'Task Dictionary', href: '#' }
];

// Author: Assistant - Standalone Task Dictionary Page
export default function TaskDictionaryPage() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Task Dictionary & Evaluation Guide - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/3 via-blue-500/3 to-purple-500/3"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            📋 Task Dictionary & Evaluation Guide
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                            Detailed breakdown of specific tasks, activities, and step-by-step evaluation methods 
                            for each KPI in the HRIS performance system
                        </p>
                    </div>

                    {/* Dictionary Component */}
                    <TaskDictionary isModal={false} />
                </div>
            </div>
        </AppLayout>
    );
}