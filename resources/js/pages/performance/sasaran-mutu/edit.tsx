import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

interface Target {
    id: number;
    title: string;
    description: string;
    target_value: number;
    current_value: number;
    unit: string;
    deadline: string;
    department: string;
    status: string;
    created_by: number;
    approved_by?: number;
    approved_at?: string;
    created_at: string;
    updated_at: string;
}

interface EditSasaranMutuProps {
    target: Target;
    myEmployee: {
        id: number;
        name: string;
        email: string;
        department: string;
        position: string;
    } | null;
    auth: any;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Performance', href: '/performance' },
    { title: 'Sasaran Mutu', href: '/performance/sasaran-mutu' },
    { title: 'Edit Target', href: '#' }
];

export default function EditSasaranMutu({ target, myEmployee, auth }: EditSasaranMutuProps) {
    const { data, setData, put, processing, errors } = useForm({
        title: target.title,
        description: target.description,
        target_value: target.target_value,
        current_value: target.current_value,
        unit: target.unit,
        deadline: target.deadline,
        department: target.department,
    });

    const isManager = ['manager', 'admin', 'hr', 'director'].includes(auth?.user?.role);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('performance.sasaran-mutu.update', target.id), {
            onSuccess: () => {
                // Redirect back to main page after successful update
            }
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit ${target.title} - Sasaran Mutu - HRIS Rumah Sakit Mata`} />

            <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                <div className="relative container mx-auto px-4 py-8">
                    <div className="rounded-2xl border border-white/40 bg-white/80 p-8 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-medium text-gray-900">
                                    Edit Target: {target.title}
                                </h3>
                                <Link
                                    href="/performance/sasaran-mutu"
                                    className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
                                >
                                    Back
                                </Link>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                                        Target Title
                                    </label>
                                    <input
                                        type="text"
                                        id="title"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        required
                                    />
                                    {errors.title && <p className="mt-2 text-sm text-red-600">{errors.title}</p>}
                                </div>

                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        rows={4}
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                        required
                                    />
                                    {errors.description && <p className="mt-2 text-sm text-red-600">{errors.description}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label htmlFor="target_value" className="block text-sm font-medium text-gray-700">
                                            Target Value
                                        </label>
                                        <input
                                            type="number"
                                            id="target_value"
                                            value={data.target_value}
                                            onChange={(e) => setData('target_value', parseInt(e.target.value))}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        />
                                        {errors.target_value && <p className="mt-2 text-sm text-red-600">{errors.target_value}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="current_value" className="block text-sm font-medium text-gray-700">
                                            Current Value
                                        </label>
                                        <input
                                            type="number"
                                            id="current_value"
                                            value={data.current_value}
                                            onChange={(e) => setData('current_value', parseInt(e.target.value))}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        />
                                        {errors.current_value && <p className="mt-2 text-sm text-red-600">{errors.current_value}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="unit" className="block text-sm font-medium text-gray-700">
                                            Unit
                                        </label>
                                        <input
                                            type="text"
                                            id="unit"
                                            value={data.unit}
                                            onChange={(e) => setData('unit', e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                            placeholder="e.g., %, units, hours"
                                            required
                                        />
                                        {errors.unit && <p className="mt-2 text-sm text-red-600">{errors.unit}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="deadline" className="block text-sm font-medium text-gray-700">
                                            Deadline
                                        </label>
                                        <input
                                            type="date"
                                            id="deadline"
                                            value={data.deadline}
                                            onChange={(e) => setData('deadline', e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        />
                                        {errors.deadline && <p className="mt-2 text-sm text-red-600">{errors.deadline}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="department" className="block text-sm font-medium text-gray-700">
                                            Department
                                        </label>
                                        <select
                                            id="department"
                                            value={data.department}
                                            onChange={(e) => setData('department', e.target.value)}
                                            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                            required
                                        >
                                            <option value="">Select Department</option>
                                            <option value="IT">IT</option>
                                            <option value="HR">HR</option>
                                            <option value="Finance">Finance</option>
                                            <option value="Operations">Operations</option>
                                            <option value="Medical">Medical</option>
                                            <option value="Nursing">Nursing</option>
                                            <option value="Laboratory">Laboratory</option>
                                            <option value="Pharmacy">Pharmacy</option>
                                            <option value="Radiology">Radiology</option>
                                            <option value="Administration">Administration</option>
                                        </select>
                                        {errors.department && <p className="mt-2 text-sm text-red-600">{errors.department}</p>}
                                    </div>
                                </div>

                                {/* Current Status Display */}
                                <div className="bg-gray-50 p-4 rounded-md">
                                    <h4 className="text-sm font-medium text-gray-700 mb-2">Current Status</h4>
                                    <div className="flex items-center space-x-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                            target.status === 'approved' ? 'bg-green-100 text-green-800' :
                                            target.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                            {target.status.charAt(0).toUpperCase() + target.status.slice(1)}
                                        </span>
                                        {target.approved_at && (
                                            <span className="text-sm text-gray-600">
                                                Approved on: {new Date(target.approved_at).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex justify-end space-x-3">
                                    <Link
                                        href="/performance/sasaran-mutu"
                                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
                                    >
                                        {processing ? 'Updating...' : 'Update Target'}
                                    </button>
                                </div>
                            </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}