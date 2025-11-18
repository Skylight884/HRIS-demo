import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Contracts',
        href: '/contracts',
    },
];

type ContractsPageProps = {
    auth?: {
        user?: {
            role?: string;
        };
    };
};

export default function Contracts() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Contracts - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 dark:from-[#1a2a3a] dark:to-[#2a3a4a]">
                <div className="container mx-auto px-4 py-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Employee Contracts</h1>
                        <p className="text-gray-600 dark:text-gray-400">Manage and view all employee contract information</p>
                    </div>
                    
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6">
                        <p className="text-gray-700 dark:text-gray-300">
                            Contract management features will be implemented here.
                        </p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
