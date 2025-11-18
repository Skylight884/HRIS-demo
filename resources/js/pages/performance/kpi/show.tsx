import React from 'react';
import { Head, Link } from '@inertiajs/react';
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
    TrendingUp,
    Star,
    Award,
    BarChart3,
    Info,
    HelpCircle,
    Lightbulb
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Performance', href: '/performance' },
    { title: 'KPI Details', href: '#' }
];

interface KpiShowProps {
    kpiTarget: any;
    myEmployee: any;
    auth: any;
}

export default function ShowKpi({ kpiTarget, myEmployee, auth }: KpiShowProps) {
    const isManager = ['manager', 'admin', 'hr', 'director'].includes(auth?.user?.role);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'achieved': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
            case 'in_progress': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
            case 'at_risk': return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400';
            case 'pending': return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
            default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'achieved': return <CheckCircle className="h-5 w-5" />;
            case 'in_progress': return <Clock className="h-5 w-5" />;
            case 'at_risk': return <AlertTriangle className="h-5 w-5" />;
            case 'pending': return <Clock className="h-5 w-5" />;
            default: return <Clock className="h-5 w-5" />;
        }
    };

    const getCategoryColor = (category: string) => {
        if (category.includes('Department')) return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
        if (category.includes('Individual')) return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400';
        if (category.includes('Team')) return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`${kpiTarget.title} - KPI Details - HRIS Rumah Sakit Mata`} />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link
                                href="/performance"
                                className="flex items-center gap-2 rounded-lg border border-gray-300/60 bg-white/70 px-4 py-2 text-sm font-semibold text-gray-700 backdrop-blur-sm transition hover:bg-white dark:border-gray-700/40 dark:bg-transparent dark:text-gray-300"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Performance
                            </Link>
                        </div>
                    </div>

                    {/* Info Banner - Author: Assistant */}
                    <div className="mb-6 rounded-xl border border-blue-200/60 bg-blue-50/60 p-4 dark:border-blue-700/40 dark:bg-blue-900/20">
                        <div className="flex items-start gap-3">
                            <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                            <div>
                                <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-1">
                                    📊 Understanding Your KPI Details
                                </h3>
                                <p className="text-sm text-blue-800 dark:text-blue-200 mb-2">
                                    This page shows detailed information about your Key Performance Indicator (KPI). 
                                    KPIs are yearly targets that measure your performance across different categories.
                                </p>
                                <div className="text-xs text-blue-700 dark:text-blue-300 space-y-1">
                                    <p>• <strong>Progress Bar:</strong> Shows how close you are to achieving your target</p>
                                    <p>• <strong>Quarterly Milestones:</strong> Tracks your progress every 3 months</p>
                                    <p>• <strong>Dual Feedback:</strong> Ratings from both your direct and indirect supervisors</p>
                                    <p>• <strong>Weight:</strong> How much this KPI contributes to your overall performance score</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* KPI Details Card */}
                    <div className="rounded-2xl border border-white/40 bg-white/80 p-8 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                        {/* Header Section */}
                        <div className="mb-6 flex items-start justify-between">
                            <div className="flex-1">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center">
                                        <Target className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                            {kpiTarget.title}
                                        </h1>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium ${getCategoryColor(kpiTarget.category)}`}>
                                                <Building className="h-4 w-4" />
                                                {kpiTarget.category}
                                            </span>
                                            <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(kpiTarget.status)}`}>
                                                {getStatusIcon(kpiTarget.status)}
                                                {kpiTarget.status.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                                                <Award className="h-4 w-4" />
                                                Weight: {kpiTarget.weight}%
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
                                {kpiTarget.description}
                            </p>
                        </div>

                        {/* Target vs Current Performance */}
                        <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                                <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Target</h4>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{kpiTarget.target}</p>
                            </div>
                            <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                                <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Current Achievement</h4>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{kpiTarget.current}</p>
                            </div>
                            <div className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                                <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Progress</h4>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{kpiTarget.progress}%</p>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-6">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Overall Progress</h4>
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{kpiTarget.progress}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3 dark:bg-gray-700">
                                <div 
                                    className={`h-3 rounded-full transition-all duration-300 ${
                                        kpiTarget.status === 'achieved' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                                        kpiTarget.status === 'in_progress' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                                        kpiTarget.status === 'at_risk' ? 'bg-gradient-to-r from-orange-500 to-red-500' :
                                        'bg-gray-400'
                                    }`}
                                    style={{ width: `${kpiTarget.progress}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Dual Feedback System */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Dual Feedback System</h3>
                                <div className="group relative">
                                    <HelpCircle className="h-4 w-4 text-gray-400 cursor-help" />
                                    <div className="absolute left-1/2 transform -translate-x-1/2 bottom-full mb-2 hidden group-hover:block z-10">
                                        <div className="bg-gray-900 text-white text-xs rounded-lg py-2 px-3 whitespace-nowrap">
                                            Two supervisors rate your performance for balanced feedback
                                            <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Author: Assistant - Explanation Box */}
                            <div className="mb-4 rounded-lg border border-yellow-200/60 bg-yellow-50/60 p-3 dark:border-yellow-700/40 dark:bg-yellow-900/10">
                                <div className="flex items-start gap-2">
                                    <Lightbulb className="h-4 w-4 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                                    <div className="text-sm">
                                        <p className="text-yellow-800 dark:text-yellow-200 mb-1">
                                            <strong>How Dual Feedback Works:</strong>
                                        </p>
                                        <ul className="text-yellow-700 dark:text-yellow-300 space-y-1 text-xs">
                                            <li>• <strong>Direct Supervisor</strong>: Your immediate manager who works with you daily</li>
                                            <li>• <strong>Indirect Supervisor</strong>: A higher-level manager who observes your work</li>
                                            <li>• <strong>Average Rating</strong>: Combined score from both supervisors for balanced evaluation</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <h4 className="text-sm font-medium text-blue-700 dark:text-blue-400">Direct Supervisor</h4>
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star 
                                                    key={i} 
                                                    className={`h-4 w-4 ${
                                                        i < kpiTarget.directSupervisorRating 
                                                            ? 'text-yellow-400 fill-current' 
                                                            : 'text-gray-300 dark:text-gray-600'
                                                    }`} 
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="font-semibold text-blue-900 dark:text-blue-100">{kpiTarget.directSupervisorName}</p>
                                    <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{kpiTarget.directSupervisorRating}/5</p>
                                </div>
                                <div className="rounded-xl bg-purple-50 dark:bg-purple-900/20 p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <h4 className="text-sm font-medium text-purple-700 dark:text-purple-400">Indirect Supervisor</h4>
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star 
                                                    key={i} 
                                                    className={`h-4 w-4 ${
                                                        i < kpiTarget.indirectSupervisorRating 
                                                            ? 'text-yellow-400 fill-current' 
                                                            : 'text-gray-300 dark:text-gray-600'
                                                    }`} 
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="font-semibold text-purple-900 dark:text-purple-100">{kpiTarget.indirectSupervisorName}</p>
                                    <p className="text-lg font-bold text-purple-600 dark:text-purple-400">{kpiTarget.indirectSupervisorRating}/5</p>
                                </div>
                                <div className="rounded-xl bg-green-50 dark:bg-green-900/20 p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <h4 className="text-sm font-medium text-green-700 dark:text-green-400">Average Rating</h4>
                                        <div className="flex items-center gap-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star 
                                                    key={i} 
                                                    className={`h-4 w-4 ${
                                                        i < kpiTarget.averageRating 
                                                            ? 'text-yellow-400 fill-current' 
                                                            : 'text-gray-300 dark:text-gray-600'
                                                    }`} 
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="font-semibold text-green-900 dark:text-green-100">Combined</p>
                                    <p className="text-lg font-bold text-green-600 dark:text-green-400">{kpiTarget.averageRating}/5</p>
                                </div>
                            </div>
                        </div>

                        {/* Quarterly Milestones */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quarterly Milestones</h3>
                                <div className="group relative">
                                    <HelpCircle className="h-4 w-4 text-gray-400 cursor-help" />
                                    <div className="absolute left-1/2 transform -translate-x-1/2 bottom-full mb-2 hidden group-hover:block z-10">
                                        <div className="bg-gray-900 text-white text-xs rounded-lg py-2 px-3 whitespace-nowrap">
                                            Progress is tracked every 3 months (quarters) throughout the year
                                            <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Author: Assistant - Quarter Explanation */}
                            <div className="mb-4 rounded-lg border border-green-200/60 bg-green-50/60 p-3 dark:border-green-700/40 dark:bg-green-900/10">
                                <div className="flex items-start gap-2">
                                    <Calendar className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5" />
                                    <div className="text-sm">
                                        <p className="text-green-800 dark:text-green-200 mb-1">
                                            <strong>Quarterly Breakdown:</strong>
                                        </p>
                                        <div className="grid grid-cols-2 gap-2 text-xs text-green-700 dark:text-green-300">
                                            <div>• <strong>Q1</strong>: January - March</div>
                                            <div>• <strong>Q2</strong>: April - June</div>
                                            <div>• <strong>Q3</strong>: July - September</div>
                                            <div>• <strong>Q4</strong>: October - December</div>
                                        </div>
                                        <p className="mt-2 text-xs text-green-600 dark:text-green-400">
                                            📊 Each quarter has incremental targets to help you stay on track for your yearly goal.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                {kpiTarget.milestones.map((milestone: any, index: number) => (
                                    <div key={index} className="rounded-xl bg-gray-50 dark:bg-gray-800 p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <h4 className="font-semibold text-gray-900 dark:text-white">{milestone.month}</h4>
                                            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${getStatusColor(milestone.status)}`}>
                                                {getStatusIcon(milestone.status)}
                                            </span>
                                        </div>
                                        <div className="space-y-1">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-500 dark:text-gray-400">Target:</span>
                                                <span className="font-medium text-gray-900 dark:text-white">{milestone.target}{typeof milestone.target === 'number' ? '%' : ''}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-500 dark:text-gray-400">Achieved:</span>
                                                <span className={`font-medium ${milestone.achieved >= milestone.target ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}`}>
                                                    {milestone.achieved || 'TBD'}{typeof milestone.achieved === 'number' && milestone.achieved > 0 ? '%' : ''}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Additional Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Calendar className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Deadline</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {new Date(kpiTarget.deadline).toLocaleDateString('id-ID')}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <BarChart3 className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Category Weight</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">{kpiTarget.weight}% of total score</p>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <TrendingUp className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Last Updated</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">
                                            {new Date(kpiTarget.lastUpdated).toLocaleDateString('id-ID')}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <User className="h-5 w-5 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">Employee</p>
                                        <p className="font-semibold text-gray-900 dark:text-white">{myEmployee?.name || 'Current User'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Author: Assistant - Status Legend */}
                        <div className="rounded-lg border border-purple-200/60 bg-purple-50/60 p-4 dark:border-purple-700/40 dark:bg-purple-900/10">
                            <h4 className="text-sm font-semibold text-purple-900 dark:text-purple-100 mb-3 flex items-center gap-2">
                                <Info className="h-4 w-4" />
                                Status Guide
                            </h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1">
                                        <CheckCircle className="h-3 w-3 text-green-600" />
                                        <span className="px-2 py-1 rounded-full bg-green-100 text-green-800 text-xs font-medium">Achieved</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-3 w-3 text-blue-600" />
                                        <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-medium">In Progress</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1">
                                        <AlertTriangle className="h-3 w-3 text-orange-600" />
                                        <span className="px-2 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-medium">At Risk</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-3 w-3 text-gray-600" />
                                        <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-800 text-xs font-medium">Pending</span>
                                    </div>
                                </div>
                            </div>
                            <p className="mt-2 text-xs text-purple-700 dark:text-purple-300">
                                🎯 Status colors help you quickly understand your progress at a glance.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}