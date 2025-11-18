import KpiDictionary from '@/components/kpi-dictionary';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Performance', href: '/performance' },
    { title: 'KPI Dictionary', href: '#' },
];

// Author: Assistant - Standalone KPI Dictionary Page
export default function KpiDictionaryPage() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="KPI Dictionary & Evaluation Guide - HRIS Rumah Sakit Mata" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/3 via-purple-500/3 to-green-500/3"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">📚 KPI Dictionary & Evaluation Guide</h1>
                        <p className="mx-auto max-w-3xl text-lg text-gray-600 dark:text-gray-400">
                            Comprehensive definitions, evaluation criteria, and guidelines for Key Performance Indicators used in the HRIS performance
                            evaluation system
                        </p>
                    </div>

                    {/* Dictionary Component */}
                    <KpiDictionary isModal={false} />
                </div>
            </div>
        </AppLayout>
    );
}
