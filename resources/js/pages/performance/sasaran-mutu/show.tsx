import React from 'react';
import { Head, usePage, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
    Target,
    Calendar,
    ArrowLeft,
    CheckCircle,
    Clock,
    AlertTriangle,
    Users,
    Building,
    Edit,
    User,
    MapPin
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Performance', href: '/performance' },
    { title: 'Sasaran Mutu', href: '/performance/sasaran-mutu' },
    { title: 'View Target', href: '#' }
];

interface ShowSasaranMutuProps {
    target: any;
    myEmployee: any;
    auth: any;
}

export default function ShowSasaranMutu({ target, myEmployee, auth }: ShowSasaranMutuProps) {
    const isManager = ['manager', 'admin', 'hr', 'director'].includes(auth?.user?.role);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'achieved': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
            case 'in_progress': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
            case 'at_risk': return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400';
            case 'not_started': return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
            default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'achieved': return <CheckCircle className="h-5 w-5" />;
            case 'in_progress': return <Clock className="h-5 w-5" />;
            case 'at_risk': return <AlertTriangle className="h-5 w-5" />;
            case 'not_started': return <Clock className="h-5 w-5" />;
            default: return <Clock className="h-5 w-5" />;
        }
    };

    const getCategoryIcon = (category: string) => {
        return category === 'medical' ? <Users className="h-5 w-5" /> : <Building className="h-5 w-5" />;
    };

    const getCategoryColor = (category: string) => {
        return category === 'medical' 
            ? 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400'
            : 'text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400';
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${target.title} - Sasaran Mutu - HRIS Rumah Sakit Mata`} />
            
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link
                                href="/performance/sasaran-mutu"
                                className="flex items-center gap-2 rounded-lg border border-gray-300/60 bg-white/70 px-4 py-2 text-sm font-semibold text-gray-700 backdrop-blur-sm transition hover:bg-white dark:border-gray-700/40 dark:bg-transparent dark:text-gray-300"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Sasaran Mutu
                            </Link>
                        </div>
                        
                        {isManager && (
                            <Link
                                href={`/performance/sasaran-mutu/${target.id}/edit`}
                                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg"
                            >
                                <Edit className="h-4 w-4" />
                                Edit Target
                            </Link>
                        )}
                    </div>

                    {/* Target Details Card */}
                    <div className="rounded-2xl border border-white/40 bg-white/80 p-8 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                        {/* Header Section */}
                        <div className="mb-6 flex items-start justify-between">
                            <div className="flex-1">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center">
                                        <Target className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                            {target.title}
                                        </h1>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium ${getCategoryColor(target.category)}`}>
                                                {getCategoryIcon(target.category)}
                                                {target.category === 'medical' ? 'Medical' : 'Corporate'}
                                            </span>
                                            <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(target.status)}`}>
                                                {getStatusIcon(target.status)}
                                                {target.status.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {target.description}
                            </p>
                        </div>

                        {/* Target vs Current Performance */}
                        <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                                <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Target</h4>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{target.target}</p>
                            </div>
                            <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                                <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Current Performance</h4>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{target.current}</p>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-6">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Progress</h4>
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{target.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3 dark:bg-gray-700">
                                <div 
                                    className={`h-3 rounded-full transition-all duration-300 ${
                                        target.status === 'achieved' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                                        target.status === 'in_progress' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                                        target.status === 'at_risk' ? 'bg-gradient-to-r from-orange-500 to-red-500' :
                                        'bg-gray-400'
                                    }`}
                                    style={{ width: `${target.progress}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Building className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Department</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">{target.department}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Users className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Assigned To</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">{target.assignedTo}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <User className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Submitted By</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">{target.submittedBy}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Calendar className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Deadline</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {new Date(target.deadline).toLocaleDateString('id-ID')}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Approval Status */}
                        {target.approvedBy && (
                            <div className="mt-6 rounded-xl bg-green-50 dark:bg-green-900/20 p-4">
                                <h4 className="text-sm font-medium text-green-800 dark:text-green-400 mb-2">Approval Status</h4>
                                <p className="text-green-700 dark:text-green-300">
                                    Approved by {target.approvedBy} on {new Date(target.approvedAt).toLocaleDateString('id-ID')}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}