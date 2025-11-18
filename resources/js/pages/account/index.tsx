import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function Account({ user }: any) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Account', href: '/account' }]}>
            <Head title="Account" />
            <div className="p-6">
                <h1 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Account</h1>
                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                    <p className="text-sm text-gray-700 dark:text-gray-300">Update your account information here.</p>
                </div>
            </div>
        </AppLayout>
    );
}





