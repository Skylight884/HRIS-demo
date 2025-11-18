import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

// Simple SVG icons
const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>
);

const HotelIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const MoneyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const DocumentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

const ChevronUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

interface BusinessTrip {
    id: number;
    destination: string;
    purpose: string;
    start_date: string;
    end_date: string;
    days: number;
    estimated_cost: number;
    actual_cost: number | null;
    transportation_type: string;
    accommodation_type: string;
    status: string;
    itinerary: string | null;
    created_at: string;
    approved_at: string | null;
    approval_notes: string | null;
    trip_report: string | null;
}

interface Employee {
    id: number;
    name: string;
    email: string;
    department: string;
    position: string;
    employee_id: string;
    phone: string | null;
    join_date: string | null;
    supervisor: {
        id: number;
        name: string;
        position: string;
        department: string;
    } | null;
}

interface Props {
    trip: BusinessTrip;
    employee: Employee | null;
    approver: Employee | null;
    employeeTripCount?: number;
    employeeApprovedTrips?: number;
    isAdmin?: boolean;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Business Trips', href: '/business-trips' },
    { title: 'Trip Details', href: '#' },
];

export default function ShowBusinessTrip({ 
    trip, 
    employee, 
    approver, 
    employeeTripCount = 0, 
    employeeApprovedTrips = 0,
    isAdmin = false 
}: Props) {
    const [expandedSections, setExpandedSections] = useState({
        itinerary: false,
        approval: false,
        report: false
    });

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const getStatusDetails = (status: string) => {
        switch (status) {
            case 'approved':
                return { 
                    color: 'bg-green-100 text-green-800', 
                    icon: <CheckIcon />, 
                    label: 'Approved' 
                };
            case 'pending':
                return { 
                    color: 'bg-yellow-100 text-yellow-800', 
                    icon: <ClockIcon />, 
                    label: 'Pending' 
                };
            case 'rejected':
                return { 
                    color: 'bg-red-100 text-red-800', 
                    icon: <XIcon />, 
                    label: 'Rejected' 
                };
            case 'completed':
                return { 
                    color: 'bg-blue-100 text-blue-800', 
                    icon: <CheckIcon />, 
                    label: 'Completed' 
                };
            default:
                return { 
                    color: 'bg-gray-100 text-gray-800', 
                    icon: <ClockIcon />, 
                    label: status.charAt(0).toUpperCase() + status.slice(1) 
                };
        }
    };

    const formatCurrency = (amount: number) => {
        // Format as IDR with proper thousands separators
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    };

    const formatDateTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const calculateDuration = (startDate: string, endDate: string) => {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const getDaysUntilTrip = (startDate: string) => {
        const start = new Date(startDate);
        const today = new Date();
        const diffTime = start.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const getCostVariance = () => {
        if (trip.actual_cost && trip.estimated_cost) {
            const variance = trip.actual_cost - trip.estimated_cost;
            const percentage = (variance / trip.estimated_cost) * 100;
            return { variance, percentage };
        }
        return null;
    };

    const costVariance = getCostVariance();
    const statusDetails = getStatusDetails(trip.status);
    const daysUntilTrip = getDaysUntilTrip(trip.start_date);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Business Trip Details - HRIS Rumah Sakit Mata" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Business Trip Details</h1>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Detailed information for trip #{trip.id}
                            </p>
                        </div>
                        
                        <Link
                            href={isAdmin ? "/business-trips" : "/my-business-trips"}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700"
                        >
                            <ArrowLeftIcon />
                            <span className="ml-2">Back to Trips</span>
                        </Link>
                    </div>
                </div>

                {trip && employee && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Trip Summary Card */}
                            <div className="bg-white shadow rounded-lg overflow-hidden dark:bg-gray-800">
                                <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-lg font-medium text-gray-900 dark:text-white">Trip Summary</h2>
                                </div>
                                <div className="px-4 py-5 sm:p-6">
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                                                <LocationIcon />
                                                <span className="ml-2">{trip.destination}</span>
                                            </h3>
                                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                                {trip.purpose}
                                            </p>
                                        </div>
                                        <div className={`mt-4 sm:mt-0 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusDetails.color}`}>
                                            {statusDetails.icon}
                                            <span className="ml-1">{statusDetails.label}</span>
                                        </div>
                                    </div>
                                    
                                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 p-2 bg-blue-100 rounded-lg dark:bg-blue-900/20">
                                                <CalendarIcon />
                                            </div>
                                            <div className="ml-3">
                                                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Dates</dt>
                                                <dd className="mt-1 text-sm text-gray-900 dark:text-white">
                                                    {formatDate(trip.start_date)} - {formatDate(trip.end_date)}
                                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                                        {calculateDuration(trip.start_date, trip.end_date)} days
                                                    </div>
                                                    {daysUntilTrip > 0 && (
                                                        <div className="text-xs text-blue-600 dark:text-blue-400">
                                                            {daysUntilTrip} days until trip
                                                        </div>
                                                    )}
                                                </dd>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 p-2 bg-green-100 rounded-lg dark:bg-green-900/20">
                                                <PlaneIcon />
                                            </div>
                                            <div className="ml-3">
                                                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Transportation</dt>
                                                <dd className="mt-1 text-sm text-gray-900 dark:text-white capitalize">
                                                    {trip.transportation_type.replace('_', ' ')}
                                                </dd>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 p-2 bg-purple-100 rounded-lg dark:bg-purple-900/20">
                                                <HotelIcon />
                                            </div>
                                            <div className="ml-3">
                                                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Accommodation</dt>
                                                <dd className="mt-1 text-sm text-gray-900 dark:text-white capitalize">
                                                    {trip.accommodation_type.replace('_', ' ')}
                                                </dd>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-start">
                                            <div className="flex-shrink-0 p-2 bg-yellow-100 rounded-lg dark:bg-yellow-900/20">
                                                <MoneyIcon />
                                            </div>
                                            <div className="ml-3">
                                                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Cost Details</dt>
                                                <dd className="mt-1 text-sm text-gray-900 dark:text-white">
                                                    Est: {formatCurrency(trip.estimated_cost)}
                                                </dd>
                                                {trip.actual_cost ? (
                                                    <>
                                                        <dd className="text-sm text-gray-500 dark:text-gray-400">
                                                            Actual: {formatCurrency(trip.actual_cost)}
                                                        </dd>
                                                        {costVariance && (
                                                            <dd className={`text-xs ${costVariance.variance >= 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                                                                {costVariance.variance >= 0 ? '+' : ''}{formatCurrency(Math.abs(costVariance.variance))} 
                                                                ({costVariance.percentage >= 0 ? '+' : ''}{costVariance.percentage.toFixed(1)}%)
                                                            </dd>
                                                        )}
                                                    </>
                                                ) : (
                                                    <dd className="text-sm text-gray-500 dark:text-gray-400">
                                                        Actual cost not yet recorded
                                                    </dd>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Itinerary Section */}
                            {trip.itinerary && (
                                <div className="bg-white shadow rounded-lg overflow-hidden dark:bg-gray-800">
                                    <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                                        <div className="flex items-center justify-between">
                                            <h2 className="text-lg font-medium text-gray-900 dark:text-white flex items-center">
                                                <DocumentIcon />
                                                <span className="ml-2">Itinerary / Notes</span>
                                            </h2>
                                            <button 
                                                onClick={() => toggleSection('itinerary')}
                                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                                            >
                                                {expandedSections.itinerary ? <ChevronUpIcon /> : <ChevronDownIcon />}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="px-4 py-5 sm:p-6">
                                        <div className={`prose prose-sm max-w-none ${expandedSections.itinerary ? '' : 'line-clamp-3'}`}>
                                            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                                                {trip.itinerary}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Approval Notes Section */}
                            {trip.approval_notes && (
                                <div className="bg-white shadow rounded-lg overflow-hidden dark:bg-gray-800">
                                    <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                                        <div className="flex items-center justify-between">
                                            <h2 className="text-lg font-medium text-gray-900 dark:text-white flex items-center">
                                                <CheckIcon />
                                                <span className="ml-2">Approval Notes</span>
                                            </h2>
                                            <button 
                                                onClick={() => toggleSection('approval')}
                                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                                            >
                                                {expandedSections.approval ? <ChevronUpIcon /> : <ChevronDownIcon />}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="px-4 py-5 sm:p-6">
                                        <div className={`prose prose-sm max-w-none ${expandedSections.approval ? '' : 'line-clamp-3'}`}>
                                            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                                                {trip.approval_notes}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Trip Report Section */}
                            {trip.trip_report && (
                                <div className="bg-white shadow rounded-lg overflow-hidden dark:bg-gray-800">
                                    <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                                        <div className="flex items-center justify-between">
                                            <h2 className="text-lg font-medium text-gray-900 dark:text-white flex items-center">
                                                <DocumentIcon />
                                                <span className="ml-2">Trip Report</span>
                                            </h2>
                                            <button 
                                                onClick={() => toggleSection('report')}
                                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                                            >
                                                {expandedSections.report ? <ChevronUpIcon /> : <ChevronDownIcon />}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="px-4 py-5 sm:p-6">
                                        <div className={`prose prose-sm max-w-none ${expandedSections.report ? '' : 'line-clamp-3'}`}>
                                            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                                                {trip.trip_report}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                        
                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Employee Information */}
                            <div className="bg-white shadow rounded-lg overflow-hidden dark:bg-gray-800">
                                <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-lg font-medium text-gray-900 dark:text-white flex items-center">
                                        <UserIcon />
                                        <span className="ml-2">Employee Information</span>
                                    </h2>
                                </div>
                                <div className="px-4 py-5 sm:p-6">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0">
                                            <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center dark:bg-blue-900/20">
                                                <UserIcon />
                                            </div>
                                        </div>
                                        <div className="ml-4">
                                            <h3 className="text-lg font-medium text-gray-900 dark:text-white">{employee.name}</h3>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{employee.position}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="mt-6 space-y-4">
                                        <div className="flex justify-between">
                                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Employee ID</span>
                                            <span className="text-sm text-gray-900 dark:text-white">{employee.employee_id}</span>
                                        </div>
                                        
                                        <div className="flex justify-between">
                                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
                                                <BriefcaseIcon className="h-4 w-4 mr-1" />
                                                Department
                                            </span>
                                            <span className="text-sm text-gray-900 dark:text-white">{employee.department}</span>
                                        </div>
                                        
                                        <div className="flex justify-between">
                                            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
                                                <MailIcon className="h-4 w-4 mr-1" />
                                                Email
                                            </span>
                                            <span className="text-sm text-gray-900 dark:text-white">{employee.email}</span>
                                        </div>
                                        
                                        {employee.phone && (
                                            <div className="flex justify-between">
                                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400 flex items-center">
                                                    <PhoneIcon className="h-4 w-4 mr-1" />
                                                    Phone
                                                </span>
                                                <span className="text-sm text-gray-900 dark:text-white">{employee.phone}</span>
                                            </div>
                                        )}
                                        
                                        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                            <div className="flex justify-between">
                                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Trips</span>
                                                <span className="text-sm text-gray-900 dark:text-white">{employeeTripCount}</span>
                                            </div>
                                            <div className="flex justify-between mt-2">
                                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Approved Trips</span>
                                                <span className="text-sm text-green-600 dark:text-green-400">{employeeApprovedTrips}</span>
                                            </div>
                                            <div className="flex justify-between mt-2">
                                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Approval Rate</span>
                                                <span className="text-sm text-blue-600 dark:text-blue-400">
                                                    {employeeTripCount > 0 ? Math.round((employeeApprovedTrips / employeeTripCount) * 100) : 0}%
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Approver Information */}
                            {approver && (
                                <div className="bg-white shadow rounded-lg overflow-hidden dark:bg-gray-800">
                                    <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                                        <h2 className="text-lg font-medium text-gray-900 dark:text-white">Approved By</h2>
                                    </div>
                                    <div className="px-4 py-5 sm:p-6">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0">
                                                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center dark:bg-green-900/20">
                                                    <CheckIcon />
                                                </div>
                                            </div>
                                            <div className="ml-3">
                                                <h3 className="text-base font-medium text-gray-900 dark:text-white">{approver.name}</h3>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">{approver.position}</p>
                                            </div>
                                        </div>
                                        
                                        <div className="mt-4 space-y-2">
                                            <div className="flex justify-between">
                                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Department</span>
                                                <span className="text-sm text-gray-900 dark:text-white">{approver.department}</span>
                                            </div>
                                            
                                            <div className="flex justify-between">
                                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Approved Date</span>
                                                <span className="text-sm text-gray-900 dark:text-white">
                                                    {trip.approved_at ? formatDateTime(trip.approved_at) : 'N/A'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            
                            {/* Trip Statistics */}
                            <div className="bg-white shadow rounded-lg overflow-hidden dark:bg-gray-800">
                                <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-lg font-medium text-gray-900 dark:text-white">Trip Statistics</h2>
                                </div>
                                <div className="px-4 py-5 sm:p-6">
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex justify-between mb-1">
                                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Trip Duration</span>
                                                <span className="text-sm font-medium text-gray-900 dark:text-white">{calculateDuration(trip.start_date, trip.end_date)} days</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                                                <div 
                                                    className="bg-blue-600 h-2 rounded-full" 
                                                    style={{ width: `${Math.min(calculateDuration(trip.start_date, trip.end_date) * 10, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                        
                                        <div>
                                            <div className="flex justify-between mb-1">
                                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Cost Efficiency</span>
                                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                                    {trip.actual_cost ? 
                                                        `${((trip.estimated_cost / trip.actual_cost) * 100).toFixed(0)}%` : 
                                                        'N/A'}
                                                </span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                                                <div 
                                                    className={`h-2 rounded-full ${trip.actual_cost && trip.estimated_cost <= trip.actual_cost ? 'bg-green-600' : 'bg-red-600'}`} 
                                                    style={{ 
                                                        width: trip.actual_cost ? 
                                                            `${Math.min((Math.min(trip.estimated_cost, trip.actual_cost) / Math.max(trip.estimated_cost, trip.actual_cost)) * 100, 100)}%` : 
                                                            '0%' 
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                        
                                        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                            <div className="flex justify-between">
                                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Created</span>
                                                <span className="text-sm text-gray-900 dark:text-white">{formatDateTime(trip.created_at)}</span>
                                            </div>
                                            {trip.approved_at && (
                                                <div className="flex justify-between mt-2">
                                                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Processing Time</span>
                                                    <span className="text-sm text-gray-900 dark:text-white">
                                                        {Math.ceil((new Date(trip.approved_at).getTime() - new Date(trip.created_at).getTime()) / (1000 * 60 * 60 * 24))} days
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}