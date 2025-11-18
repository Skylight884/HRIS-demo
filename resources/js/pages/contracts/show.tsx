import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
    ArrowLeft,
    Calendar,
    FileText,
    User,
    Building,
    Mail,
    Badge,
    Download,
    Edit,
    Clock,
    CheckCircle,
    AlertTriangle
} from 'lucide-react';

interface Props {
    employee: {
        id: number;
        name: string;
        email: string;
        position: string;
        department: string;
        employment_status: string;
        join_date: string;
        contract_end_date?: string;
    };
    auth: {
        user: {
            role: string;
        };
    };
}

export default function ShowContract({ employee, auth }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Contracts', href: '/contracts' },
        { title: employee.name, href: `/contracts/${employee.id}` }
    ];

    const isContract = (employee.employment_status || '').toLowerCase() === 'kontrak';
    const statusLabel = isContract ? 'Contract' : 'Permanent';
    const employmentTypeLabel = isContract ? 'PKWT' : 'PKWTT';
    
    const formatDate = (dateStr?: string) => {
        if (!dateStr) return '—';
        const dt = new Date(dateStr);
        if (Number.isNaN(dt.getTime())) {
            const d = (dateStr.split('T')[0] || dateStr).trim();
            const safe = new Date(d);
            return Number.isNaN(safe.getTime())
                ? d
                : new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(safe);
        }
        return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(dt);
    };

    const daysLeft = (() => {
        if (!isContract || !employee.contract_end_date) return undefined;
        const end = new Date(employee.contract_end_date).getTime();
        const now = Date.now();
        return Math.max(0, Math.ceil((end - now) / (1000 * 60 * 60 * 24)));
    })();

    const getContractStatus = () => {
        if (!isContract) return { label: 'Permanent', color: 'emerald', icon: CheckCircle };
        if (!employee.contract_end_date) return { label: 'Active', color: 'blue', icon: CheckCircle };
        
        if (daysLeft !== undefined) {
            if (daysLeft <= 0) return { label: 'Expired', color: 'red', icon: AlertTriangle };
            if (daysLeft <= 30) return { label: 'Expiring Soon', color: 'orange', icon: Clock };
        }
        
        return { label: 'Active', color: 'green', icon: CheckCircle };
    };

    const contractStatus = getContractStatus();
    const IconComponent = contractStatus.icon;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${employee.name} - Contract Details - HRIS Rumah Sakit Mata`} />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <FileText className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {employee.name}
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Contract Details • {employee.department}
                                    </p>
                                </div>
                            </div>
                            
                            <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-sm ${
                                contractStatus.color === 'emerald' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' :
                                contractStatus.color === 'green' ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' :
                                contractStatus.color === 'blue' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' :
                                contractStatus.color === 'orange' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300' :
                                'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                            }`}>
                                <IconComponent className="h-4 w-4" />
                                {contractStatus.label}
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-3">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Employee Information */}
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                    <User className="h-5 w-5" />
                                    Employee Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Full Name</p>
                                            <p className="font-semibold text-gray-900 dark:text-white">{employee.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Email Address</p>
                                            <p className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                                <Mail className="h-4 w-4" />
                                                {employee.email}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Employee ID</p>
                                            <p className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                                <Badge className="h-4 w-4" />
                                                EMP-{employee.id.toString().padStart(4, '0')}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Position</p>
                                            <p className="font-semibold text-gray-900 dark:text-white">{employee.position}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Department</p>
                                            <p className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                                <Building className="h-4 w-4" />
                                                {employee.department}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Employment Status</p>
                                            <p className="font-semibold text-gray-900 dark:text-white">{employee.employment_status}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contract Details */}
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                    <FileText className="h-5 w-5" />
                                    Contract Information
                                </h3>
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Contract Type</p>
                                            <div className="flex items-center gap-2">
                                                <p className="font-semibold text-gray-900 dark:text-white">{employmentTypeLabel}</p>
                                                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                                                    isContract 
                                                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300'
                                                        : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300'
                                                }`}>
                                                    <span className={`h-1.5 w-1.5 rounded-full ${isContract ? 'bg-blue-500' : 'bg-emerald-500'}`}></span>
                                                    {statusLabel}
                                                </span>
                                            </div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                {isContract ? 'Fixed-term employment contract' : 'Permanent employment contract'}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Contract Status</p>
                                            <p className="font-semibold text-gray-900 dark:text-white">{contractStatus.label}</p>
                                            {isContract && daysLeft !== undefined && (
                                                <p className={`text-xs mt-1 ${
                                                    daysLeft <= 0 ? 'text-red-600 dark:text-red-400' :
                                                    daysLeft <= 30 ? 'text-orange-600 dark:text-orange-400' :
                                                    'text-green-600 dark:text-green-400'
                                                }`}>
                                                    {daysLeft <= 0 ? 'Contract has expired' : 
                                                     daysLeft <= 30 ? `Expires in ${daysLeft} days` :
                                                     `${daysLeft} days remaining`}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-900/20">
                                                <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-1 flex items-center gap-2">
                                                    <Calendar className="h-4 w-4" />
                                                    Start Date
                                                </p>
                                                <p className="text-lg font-bold text-blue-900 dark:text-blue-300">
                                                    {formatDate(employee.join_date)}
                                                </p>
                                            </div>
                                            
                                            {isContract && employee.contract_end_date && (
                                                <div className={`rounded-xl p-4 ${
                                                    daysLeft !== undefined && daysLeft <= 30 
                                                        ? 'bg-orange-50 dark:bg-orange-900/20'
                                                        : 'bg-green-50 dark:bg-green-900/20'
                                                }`}>
                                                    <p className={`text-sm font-medium mb-1 flex items-center gap-2 ${
                                                        daysLeft !== undefined && daysLeft <= 30
                                                            ? 'text-orange-600 dark:text-orange-400'
                                                            : 'text-green-600 dark:text-green-400'
                                                    }`}>
                                                        <Calendar className="h-4 w-4" />
                                                        End Date
                                                    </p>
                                                    <p className={`text-lg font-bold ${
                                                        daysLeft !== undefined && daysLeft <= 30
                                                            ? 'text-orange-900 dark:text-orange-300'
                                                            : 'text-green-900 dark:text-green-300'
                                                    }`}>
                                                        {formatDate(employee.contract_end_date)}
                                                    </p>
                                                </div>
                                            )}
                                            
                                            {!isContract && (
                                                <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-900/20">
                                                    <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-1 flex items-center gap-2">
                                                        <CheckCircle className="h-4 w-4" />
                                                        Contract Duration
                                                    </p>
                                                    <p className="text-lg font-bold text-emerald-900 dark:text-emerald-300">
                                                        Permanent
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {isContract && (
                                        <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                                            <div className="text-center">
                                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Contract Duration</p>
                                                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                                    {(() => {
                                                        if (!employee.contract_end_date) return '—';
                                                        const start = new Date(employee.join_date);
                                                        const end = new Date(employee.contract_end_date);
                                                        const diffTime = Math.abs(end.getTime() - start.getTime());
                                                        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                                                        const years = Math.floor(diffDays / 365);
                                                        const months = Math.floor((diffDays % 365) / 30);
                                                        
                                                        if (years > 0) {
                                                            return months > 0 ? `${years} year${years > 1 ? 's' : ''}, ${months} month${months > 1 ? 's' : ''}` : `${years} year${years > 1 ? 's' : ''}`;
                                                        }
                                                        return `${months} month${months > 1 ? 's' : ''}`;
                                                    })()} 
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Quick Actions */}
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                                <div className="space-y-3">
                                    <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg">
                                        <Download className="h-4 w-4" />
                                        Download Contract
                                    </button>
                                    
                                    {auth.user.role !== 'user' && (
                                        <button className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-blue-300/60 bg-white/70 px-4 py-3 text-sm font-semibold text-blue-700 backdrop-blur-sm transition hover:bg-white dark:border-blue-700/40 dark:bg-transparent dark:text-blue-300">
                                            <Edit className="h-4 w-4" />
                                            Edit Contract
                                        </button>
                                    )}
                                    
                                    <button
                                        onClick={() => window.history.back()}
                                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                    >
                                        <ArrowLeft className="h-4 w-4" />
                                        Back to List
                                    </button>
                                </div>
                            </div>

                            {/* Contract Renewal (for contracts only) */}
                            {isContract && (
                                <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Contract Renewal</h3>
                                    <div className="space-y-3">
                                        {daysLeft !== undefined && daysLeft <= 90 ? (
                                            <>
                                                <div className={`rounded-xl p-3 ${
                                                    daysLeft <= 30 ? 'bg-orange-50 dark:bg-orange-900/20' : 'bg-yellow-50 dark:bg-yellow-900/20'
                                                }`}>
                                                    <p className={`text-sm font-medium ${
                                                        daysLeft <= 30 ? 'text-orange-700 dark:text-orange-300' : 'text-yellow-700 dark:text-yellow-300'
                                                    }`}>
                                                        {daysLeft <= 0 ? 'Contract has expired' :
                                                         daysLeft <= 30 ? 'Renewal required soon' :
                                                         'Renewal period approaching'}
                                                    </p>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                                        {daysLeft <= 0 ? 'Please contact HR immediately' :
                                                         `Contract expires in ${daysLeft} days`}
                                                    </p>
                                                </div>
                                                <button className="w-full rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg">
                                                    Request Renewal
                                                </button>
                                            </>
                                        ) : (
                                            <div className="rounded-xl bg-green-50 p-3 dark:bg-green-900/20">
                                                <p className="text-sm font-medium text-green-700 dark:text-green-300">
                                                    Contract is active
                                                </p>
                                                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                                    Renewal will be available 90 days before expiration
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Help & Support */}
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Need Help?</h3>
                                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                                    <p>For contract-related questions:</p>
                                    <p className="font-medium">Email: hr@rsmata.com</p>
                                    <p className="font-medium">Phone: +62 21 1234 5678</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                        Office hours: Mon-Fri, 9:00-17:00
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}