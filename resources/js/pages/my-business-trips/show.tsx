import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { ArrowLeft, Plane } from 'lucide-react';

interface Props {
    businessTripId: string;
}

export default function ShowMyBusinessTrip({ businessTripId }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'My Business Trips', href: '/my-business-trips' },
        { title: `Trip #${businessTripId}`, href: `/my-business-trips/${businessTripId}` }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`My Business Trip #${businessTripId} - HRIS Rumah Sakit Mata`} />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    <div className="mb-8">
                        <div className="flex items-center space-x-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                <Plane className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                    My Business Trip #{businessTripId}
                                </h1>
                                <p className="text-gray-600 dark:text-gray-400">
                                    View your business trip details and status
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-white/40 bg-white/80 p-8 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                        <div className="text-center py-12">
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Business trip details for trip #{businessTripId} will be displayed here.
                            </p>
                            <button
                                onClick={() => window.history.back()}
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to My Trips
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}