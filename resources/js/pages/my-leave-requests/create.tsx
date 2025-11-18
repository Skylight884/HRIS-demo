import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
    Calendar,
    Save,
    ArrowLeft,
    FileText,
    Clock,
    User,
    AlertCircle
} from 'lucide-react';

interface Props {
    employee: {
        id: number;
        name: string;
        email: string;
        department: string;
        position: string;
    };
}

export default function CreateLeaveRequest({ employee }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        leave_type: '',
        start_date: '',
        end_date: '',
        reason: '',
        notes: '',
        emergency_contact: '',
        emergency_phone: ''
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'My Leave Requests', href: '/my-leave-requests' },
        { title: 'Create Request', href: '/my-leave-requests/create' }
    ];

    const leaveTypes = [
        { value: 'annual', label: 'Annual Leave', description: 'Regular yearly vacation leave' },
        { value: 'sick', label: 'Sick Leave', description: 'Medical leave for illness' },
        { value: 'emergency', label: 'Emergency Leave', description: 'Urgent personal matters' },
        { value: 'maternity', label: 'Maternity Leave', description: 'Pregnancy and childbirth leave' },
        { value: 'paternity', label: 'Paternity Leave', description: 'Father\'s leave for childbirth' },
        { value: 'unpaid', label: 'Unpaid Leave', description: 'Leave without pay' }
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/my-leave-requests');
    };

    const calculateDays = () => {
        if (data.start_date && data.end_date) {
            const start = new Date(data.start_date);
            const end = new Date(data.end_date);
            const diffTime = Math.abs(end.getTime() - start.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
            return diffDays;
        }
        return 0;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Leave Request - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center space-x-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                <Calendar className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create Leave Request</h1>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Submit a new leave request for approval
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Employee Info Card */}
                    <div className="mb-8 rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <User className="h-5 w-5" />
                            Employee Information
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Name</p>
                                <p className="font-semibold text-gray-900 dark:text-white">{employee.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                                <p className="font-semibold text-gray-900 dark:text-white">{employee.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Department</p>
                                <p className="font-semibold text-gray-900 dark:text-white">{employee.department}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">Position</p>
                                <p className="font-semibold text-gray-900 dark:text-white">{employee.position}</p>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="rounded-2xl border border-white/40 bg-white/80 p-8 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Leave Type */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    <FileText className="h-5 w-5" />
                                    Leave Details
                                </h3>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                                        Leave Type
                                    </label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                        {leaveTypes.map((type) => (
                                            <label
                                                key={type.value}
                                                className={`relative rounded-xl border-2 p-4 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
                                                    data.leave_type === type.value
                                                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-400'
                                                        : 'border-gray-200 dark:border-gray-600'
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="leave_type"
                                                    value={type.value}
                                                    checked={data.leave_type === type.value}
                                                    onChange={e => setData('leave_type', e.target.value)}
                                                    className="sr-only"
                                                />
                                                <div className="text-center">
                                                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                                                        {type.label}
                                                    </h4>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                                        {type.description}
                                                    </p>
                                                    {data.leave_type === type.value && (
                                                        <div className="absolute top-2 right-2 h-4 w-4 rounded-full bg-blue-500 flex items-center justify-center">
                                                            <div className="h-2 w-2 rounded-full bg-white"></div>
                                                        </div>
                                                    )}
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                    {errors.leave_type && <p className="mt-2 text-sm text-red-600">{errors.leave_type}</p>}
                                </div>
                            </div>

                            {/* Dates */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    <Calendar className="h-5 w-5" />
                                    Leave Period
                                </h3>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Start Date
                                        </label>
                                        <input
                                            type="date"
                                            value={data.start_date}
                                            onChange={e => setData('start_date', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        />
                                        {errors.start_date && <p className="mt-1 text-sm text-red-600">{errors.start_date}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            End Date
                                        </label>
                                        <input
                                            type="date"
                                            value={data.end_date}
                                            onChange={e => setData('end_date', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        />
                                        {errors.end_date && <p className="mt-1 text-sm text-red-600">{errors.end_date}</p>}
                                    </div>
                                </div>

                                {/* Duration Display */}
                                {data.start_date && data.end_date && (
                                    <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-900/20">
                                        <div className="flex items-center gap-2">
                                            <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                            <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                                                Duration: {calculateDays()} day{calculateDays() !== 1 ? 's' : ''}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Reason */}
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Reason for Leave *
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={data.reason}
                                        onChange={e => setData('reason', e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        placeholder="Please provide a brief reason for your leave request..."
                                    />
                                    {errors.reason && <p className="mt-1 text-sm text-red-600">{errors.reason}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Additional Notes (Optional)
                                    </label>
                                    <textarea
                                        rows={2}
                                        value={data.notes}
                                        onChange={e => setData('notes', e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        placeholder="Any additional information or special requests..."
                                    />
                                    {errors.notes && <p className="mt-1 text-sm text-red-600">{errors.notes}</p>}
                                </div>
                            </div>

                            {/* Emergency Contact */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    <AlertCircle className="h-5 w-5" />
                                    Emergency Contact
                                </h3>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Emergency Contact Name
                                        </label>
                                        <input
                                            type="text"
                                            value={data.emergency_contact}
                                            onChange={e => setData('emergency_contact', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                            placeholder="Full name of emergency contact"
                                        />
                                        {errors.emergency_contact && <p className="mt-1 text-sm text-red-600">{errors.emergency_contact}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Emergency Contact Phone
                                        </label>
                                        <input
                                            type="tel"
                                            value={data.emergency_phone}
                                            onChange={e => setData('emergency_phone', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                            placeholder="+62 812 3456 7890"
                                        />
                                        {errors.emergency_phone && <p className="mt-1 text-sm text-red-600">{errors.emergency_phone}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
                                <button
                                    type="button"
                                    onClick={() => window.history.back()}
                                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                    Cancel
                                </button>
                                
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg disabled:opacity-50"
                                >
                                    {processing ? (
                                        <Clock className="h-4 w-4 animate-spin" />
                                    ) : (
                                        <Save className="h-4 w-4" />
                                    )}
                                    {processing ? 'Submitting...' : 'Submit Request'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}