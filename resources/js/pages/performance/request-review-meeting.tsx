import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { AlertCircle, ArrowLeft, Calendar, User } from 'lucide-react';
import React from 'react';

interface RequestReviewMeetingProps {
    myEmployee: any;
    auth: {
        user: any;
    };
}

export default function RequestReviewMeeting({ myEmployee, auth }: RequestReviewMeetingProps) {
    const { data, setData, post, processing, errors } = useForm({
        meeting_type: 'performance_review',
        preferred_date: '',
        preferred_time: '',
        duration: '60',
        agenda: '',
        additional_notes: '',
        attendees: [],
        location: 'meeting_room',
        urgency: 'normal',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/performance/request-review-meeting');
    };

    const meetingTypes = [
        { value: 'performance_review', label: 'Performance Review', description: 'Regular performance assessment and feedback' },
        { value: 'goal_setting', label: 'Goal Setting', description: 'Set new objectives and KPIs for next period' },
        { value: 'career_development', label: 'Career Development', description: 'Discuss career growth and development plans' },
        { value: 'improvement_plan', label: 'Improvement Plan', description: 'Address performance issues and create action plan' },
    ];

    const urgencyLevels = [
        { value: 'low', label: 'Low', color: 'text-green-600 bg-green-100' },
        { value: 'normal', label: 'Normal', color: 'text-blue-600 bg-blue-100' },
        { value: 'high', label: 'High', color: 'text-orange-600 bg-orange-100' },
        { value: 'urgent', label: 'Urgent', color: 'text-red-600 bg-red-100' },
    ];

    return (
        <AppLayout
            title="Request Review Meeting"
            renderHeader={() => <h2 className="text-xl leading-tight font-semibold text-gray-800">Request Review Meeting</h2>}
        >
            <Head title="Request Review Meeting" />

            <div className="py-12">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-8">
                        <Link href="/performance" className="mb-4 inline-flex items-center text-sm text-gray-600 hover:text-gray-900">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Performance
                        </Link>

                        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                            <div className="mb-4 flex items-center">
                                <div className="mr-4 rounded-lg bg-blue-100 p-2">
                                    <Calendar className="h-6 w-6 text-blue-600" />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">Request Review Meeting</h1>
                                    <p className="text-gray-600">Schedule a performance review meeting with your supervisor</p>
                                </div>
                            </div>

                            {myEmployee && (
                                <div className="rounded-lg bg-gray-50 p-4">
                                    <div className="flex items-center">
                                        <User className="mr-3 h-5 w-5 text-gray-500" />
                                        <div>
                                            <p className="font-medium text-gray-900">{myEmployee.name}</p>
                                            <p className="text-sm text-gray-600">
                                                {myEmployee.position} • {myEmployee.department}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Form */}
                    <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
                        <form onSubmit={handleSubmit} className="space-y-6 p-6">
                            {/* Meeting Type */}
                            <div>
                                <label className="mb-3 block text-sm font-medium text-gray-700">Meeting Type *</label>
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    {meetingTypes.map((type) => (
                                        <label
                                            key={type.value}
                                            className={`relative flex cursor-pointer rounded-lg border p-4 focus:outline-none ${
                                                data.meeting_type === type.value ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:bg-gray-50'
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="meeting_type"
                                                value={type.value}
                                                checked={data.meeting_type === type.value}
                                                onChange={(e) => setData('meeting_type', e.target.value)}
                                                className="sr-only"
                                            />
                                            <div className="flex w-full items-center justify-between">
                                                <div className="flex items-center">
                                                    <div className="text-sm">
                                                        <p
                                                            className={`font-medium ${
                                                                data.meeting_type === type.value ? 'text-blue-900' : 'text-gray-900'
                                                            }`}
                                                        >
                                                            {type.label}
                                                        </p>
                                                        <p className={`${data.meeting_type === type.value ? 'text-blue-700' : 'text-gray-500'}`}>
                                                            {type.description}
                                                        </p>
                                                    </div>
                                                </div>
                                                {data.meeting_type === type.value && (
                                                    <div className="shrink-0 text-blue-600">
                                                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                                            <path
                                                                fillRule="evenodd"
                                                                d="M20.707 5.293a1 1 0 010 1.414l-11 11a1 1 0 01-1.414 0l-5-5a1 1 0 011.414-1.414L9 15.586 19.293 5.293a1 1 0 011.414 0z"
                                                                clipRule="evenodd"
                                                            />
                                                        </svg>
                                                    </div>
                                                )}
                                            </div>
                                        </label>
                                    ))}
                                </div>
                                {errors.meeting_type && <p className="mt-2 text-sm text-red-600">{errors.meeting_type}</p>}
                            </div>

                            {/* Date and Time */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                <div>
                                    <label htmlFor="preferred_date" className="mb-2 block text-sm font-medium text-gray-700">
                                        Preferred Date *
                                    </label>
                                    <input
                                        type="date"
                                        id="preferred_date"
                                        value={data.preferred_date}
                                        onChange={(e) => setData('preferred_date', e.target.value)}
                                        min={new Date().toISOString().split('T')[0]}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
                                        required
                                    />
                                    {errors.preferred_date && <p className="mt-2 text-sm text-red-600">{errors.preferred_date}</p>}
                                </div>

                                <div>
                                    <label htmlFor="preferred_time" className="mb-2 block text-sm font-medium text-gray-700">
                                        Preferred Time *
                                    </label>
                                    <select
                                        id="preferred_time"
                                        value={data.preferred_time}
                                        onChange={(e) => setData('preferred_time', e.target.value)}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
                                        required
                                    >
                                        <option value="">Select time</option>
                                        <option value="09:00">9:00 AM</option>
                                        <option value="10:00">10:00 AM</option>
                                        <option value="11:00">11:00 AM</option>
                                        <option value="13:00">1:00 PM</option>
                                        <option value="14:00">2:00 PM</option>
                                        <option value="15:00">3:00 PM</option>
                                        <option value="16:00">4:00 PM</option>
                                    </select>
                                    {errors.preferred_time && <p className="mt-2 text-sm text-red-600">{errors.preferred_time}</p>}
                                </div>

                                <div>
                                    <label htmlFor="duration" className="mb-2 block text-sm font-medium text-gray-700">
                                        Duration (minutes)
                                    </label>
                                    <select
                                        id="duration"
                                        value={data.duration}
                                        onChange={(e) => setData('duration', e.target.value)}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
                                    >
                                        <option value="30">30 minutes</option>
                                        <option value="60">1 hour</option>
                                        <option value="90">1.5 hours</option>
                                        <option value="120">2 hours</option>
                                    </select>
                                </div>
                            </div>

                            {/* Location and Urgency */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <label htmlFor="location" className="mb-2 block text-sm font-medium text-gray-700">
                                        Meeting Location
                                    </label>
                                    <select
                                        id="location"
                                        value={data.location}
                                        onChange={(e) => setData('location', e.target.value)}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
                                    >
                                        <option value="meeting_room">Meeting Room</option>
                                        <option value="conference_room">Conference Room</option>
                                        <option value="supervisor_office">Supervisor Office</option>
                                        <option value="virtual">Virtual Meeting</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="urgency" className="mb-2 block text-sm font-medium text-gray-700">
                                        Urgency Level
                                    </label>
                                    <select
                                        id="urgency"
                                        value={data.urgency}
                                        onChange={(e) => setData('urgency', e.target.value)}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
                                    >
                                        {urgencyLevels.map((level) => (
                                            <option key={level.value} value={level.value}>
                                                {level.label}
                                            </option>
                                        ))}
                                    </select>
                                    <div className="mt-2">
                                        <span
                                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${urgencyLevels.find((l) => l.value === data.urgency)?.color}`}
                                        >
                                            {urgencyLevels.find((l) => l.value === data.urgency)?.label}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Agenda */}
                            <div>
                                <label htmlFor="agenda" className="mb-2 block text-sm font-medium text-gray-700">
                                    Meeting Agenda *
                                </label>
                                <textarea
                                    id="agenda"
                                    rows={4}
                                    value={data.agenda}
                                    onChange={(e) => setData('agenda', e.target.value)}
                                    placeholder="Describe what you'd like to discuss in this meeting..."
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
                                    required
                                />
                                {errors.agenda && <p className="mt-2 text-sm text-red-600">{errors.agenda}</p>}
                            </div>

                            {/* Additional Notes */}
                            <div>
                                <label htmlFor="additional_notes" className="mb-2 block text-sm font-medium text-gray-700">
                                    Additional Notes
                                </label>
                                <textarea
                                    id="additional_notes"
                                    rows={3}
                                    value={data.additional_notes}
                                    onChange={(e) => setData('additional_notes', e.target.value)}
                                    placeholder="Any additional information or special requirements..."
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>

                            {/* Info Box */}
                            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <AlertCircle className="h-5 w-5 text-blue-400" />
                                    </div>
                                    <div className="ml-3">
                                        <h3 className="text-sm font-medium text-blue-800">Meeting Request Process</h3>
                                        <div className="mt-2 text-sm text-blue-700">
                                            <p>
                                                Your meeting request will be sent to your supervisor for approval. They will review your request and
                                                get back to you within 24-48 hours with confirmation or alternative suggestions.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="flex justify-end space-x-3">
                                <Link
                                    href="/performance"
                                    className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                                >
                                    Cancel
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-md border border-transparent bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                >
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
