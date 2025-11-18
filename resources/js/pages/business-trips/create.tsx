import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
    Calendar,
    MapPin,
    Plane,
    Save,
    ArrowLeft,
    DollarSign,
    FileText,
    Clock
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

export default function CreateBusinessTrip({ employee }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        destination: '',
        purpose: '',
        start_date: '',
        end_date: '',
        estimated_cost: '',
        notes: '',
        transportation: 'flight',
        accommodation: 'hotel'
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Business Trips', href: '/business-trips' },
        { title: 'Create Trip', href: '/business-trips/create' }
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/business-trips');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Business Trip - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center space-x-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                <Plane className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create Business Trip</h1>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Submit a new business trip request for approval
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Employee Info Card */}
                    <div className="mb-8 rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Employee Information</h3>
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
                            {/* Trip Details */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    <MapPin className="h-5 w-5" />
                                    Trip Details
                                </h3>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Destination
                                        </label>
                                        <input
                                            type="text"
                                            value={data.destination}
                                            onChange={e => setData('destination', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                            placeholder="Enter destination city/country"
                                        />
                                        {errors.destination && <p className="mt-1 text-sm text-red-600">{errors.destination}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Purpose
                                        </label>
                                        <input
                                            type="text"
                                            value={data.purpose}
                                            onChange={e => setData('purpose', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                            placeholder="Meeting, conference, training, etc."
                                        />
                                        {errors.purpose && <p className="mt-1 text-sm text-red-600">{errors.purpose}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Dates */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    <Calendar className="h-5 w-5" />
                                    Schedule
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
                            </div>

                            {/* Budget & Logistics */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    <DollarSign className="h-5 w-5" />
                                    Budget & Logistics
                                </h3>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Estimated Cost (IDR)
                                        </label>
                                        <input
                                            type="number"
                                            value={data.estimated_cost}
                                            onChange={e => setData('estimated_cost', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                            placeholder="5000000"
                                        />
                                        {errors.estimated_cost && <p className="mt-1 text-sm text-red-600">{errors.estimated_cost}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Transportation
                                        </label>
                                        <select
                                            value={data.transportation}
                                            onChange={e => setData('transportation', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        >
                                            <option value="flight">Flight</option>
                                            <option value="train">Train</option>
                                            <option value="bus">Bus</option>
                                            <option value="car">Car</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Accommodation
                                        </label>
                                        <select
                                            value={data.accommodation}
                                            onChange={e => setData('accommodation', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        >
                                            <option value="hotel">Hotel</option>
                                            <option value="guest_house">Guest House</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Notes */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    <FileText className="h-5 w-5" />
                                    Additional Notes
                                </h3>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Notes (Optional)
                                    </label>
                                    <textarea
                                        rows={4}
                                        value={data.notes}
                                        onChange={e => setData('notes', e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        placeholder="Additional details, special requirements, etc."
                                    />
                                    {errors.notes && <p className="mt-1 text-sm text-red-600">{errors.notes}</p>}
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