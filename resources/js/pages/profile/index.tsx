import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function Profile({ user }: any) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Profile', href: '/profile' }]}>
            <Head title="Profile" />
            <div className="p-6">
                <h1 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Profile</h1>
                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                        Name: <span className="font-semibold">{user?.name}</span>
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                        Email: <span className="font-semibold">{user?.email}</span>
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                        Role: <span className="font-semibold">{user?.role}</span>
                    </p>
                </div>
            </div>
        </AppLayout>
    );
}





