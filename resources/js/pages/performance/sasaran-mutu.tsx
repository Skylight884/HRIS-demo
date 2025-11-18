import React, { useState } from 'react';
import { Head, usePage, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import {
    Target, 
    Calendar, 
    Plus, 
    Eye,
    Edit,
    Trash2,
    CheckCircle,
    Clock,
    AlertTriangle,
    TrendingUp,
    Award,
    Filter,
    Download,
    Upload,
    Users,
    Building,
    Info
} from 'lucide-react';

export default function SasaranMutu() {
    const { myEmployee, auth, departmentTargets, allDepartments } = usePage().props as any;
    const isUser = auth?.user?.role === 'user';
    const isManager = ['manager', 'admin', 'hr', 'director'].includes(auth?.user?.role);

    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const [filterStatus, setFilterStatus] = useState('all');

    // Use dynamic data from backend instead of static mock data
    const targets = departmentTargets || [];
    
    // Calculate statistics dynamically
    const monthlyStats = {
        total: targets.length,
        achieved: targets.filter((t: any) => t.status === 'achieved').length,
        in_progress: targets.filter((t: any) => t.status === 'in_progress').length,
        at_risk: targets.filter((t: any) => t.status === 'at_risk').length,
        not_started: targets.filter((t: any) => t.status === 'not_started').length
    };

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    // Handle button actions
    const handleViewTarget = (target: any) => {
        router.get(route('performance.sasaran-mutu.show', target.id));
    };

    const handleEditTarget = (target: any) => {
        router.get(route('performance.sasaran-mutu.edit', target.id));
    };

    const handleDeleteTarget = (target: any) => {
        if (confirm(`Are you sure you want to delete "${target.title}"?`)) {
            router.delete(route('performance.sasaran-mutu.destroy', target.id), {
                onSuccess: () => {
                    // The page will automatically refresh with the success message
                },
                onError: (errors) => {
                    console.error('Delete failed:', errors);
                    alert('Failed to delete target. Please try again.');
                }
            });
        }
    };

    const filteredTargets = targets.filter((target: any) => {
        const matchesMonth = target.month === currentMonth && target.year === currentYear;
        const matchesStatus = filterStatus === 'all' || target.status === filterStatus;
        return matchesMonth && matchesStatus;
    });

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
            case 'achieved': return <CheckCircle className="h-4 w-4" />;
            case 'in_progress': return <Clock className="h-4 w-4" />;
            case 'at_risk': return <AlertTriangle className="h-4 w-4" />;
            case 'not_started': return <Clock className="h-4 w-4" />;
            default: return <Clock className="h-4 w-4" />;
        }
    };

    const getCategoryIcon = (category: string) => {
        return category === 'medical' ? <Users className="h-4 w-4" /> : <Building className="h-4 w-4" />;
    };

    const getCategoryColor = (category: string) => {
        return category === 'medical' 
            ? 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400'
            : 'text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400';
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Performance', href: '/performance' },
        { title: 'Sasaran Mutu', href: '/performance/sasaran-mutu' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Sasaran Mutu (Quality Targets) - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center">
                                <Target className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                                Sasaran Mutu
                            </h1>
                        </div>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                            Monthly Quality Targets - Track and manage quality objectives for medical and corporate staff
                            {myEmployee && (
                                <span className="block mt-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                                    🏥 {myEmployee.name} • {myEmployee.department} • {myEmployee.position}
                                </span>
                            )}
                        </p>
                    </div>

                    {/* Author: Assistant - Sasaran Mutu Explanation */}
                    <div className="mb-8 rounded-lg border border-green-200/60 bg-green-50/60 p-4 dark:border-green-700/40 dark:bg-green-900/20">
                        <div className="flex items-start gap-3">
                            <Info className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5" />
                            <div>
                                <h3 className="text-sm font-semibold text-green-900 dark:text-green-100 mb-1">
                                    🎯 Understanding Sasaran Mutu (Quality Targets)
                                </h3>
                                <p className="text-sm text-green-800 dark:text-green-200 mb-2">
                                    Sasaran Mutu are monthly quality improvement targets specific to your department and role. 
                                    Unlike yearly KPIs, these focus on short-term quality objectives.
                                </p>
                                <div className="text-xs text-green-700 dark:text-green-300 space-y-1">
                                    <p>• <strong>Monthly Focus:</strong> New targets each month for continuous improvement</p>
                                    <p>• <strong>Department-Specific:</strong> Tailored to your department's quality standards</p>
                                    <p>• <strong>Quality-Oriented:</strong> Focus on patient care, safety, and service quality</p>
                                    <p>• <strong>Role-Based:</strong> Different targets for medical staff vs. corporate staff</p>
                                </div>
                                <div className="mt-2 p-2 bg-green-100 dark:bg-green-900/20 rounded text-xs">
                                    <p className="text-green-800 dark:text-green-200">
                                        📅 <strong>Difference from KPIs:</strong> KPIs are yearly performance measures, while Sasaran Mutu are monthly quality targets.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="mb-8 flex flex-col lg:flex-row gap-4 items-center justify-between">
                        <div className="flex flex-wrap gap-4 items-center">
                            {/* Month/Year Selector */}
                            <div className="flex items-center gap-2">
                                <Calendar className="h-5 w-5 text-gray-500" />
                                <select 
                                    value={currentMonth}
                                    onChange={(e) => setCurrentMonth(parseInt(e.target.value))}
                                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                >
                                    {months.map((month, index) => (
                                        <option key={index} value={index}>{month}</option>
                                    ))}
                                </select>
                                <select 
                                    value={currentYear}
                                    onChange={(e) => setCurrentYear(parseInt(e.target.value))}
                                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                >
                                    <option value={2024}>2024</option>
                                    <option value={2023}>2023</option>
                                    <option value={2025}>2025</option>
                                </select>
                            </div>

                            {/* Status Filter */}
                            <div className="flex items-center gap-2">
                                <Filter className="h-5 w-5 text-gray-500" />
                                <select 
                                    value={filterStatus}
                                    onChange={(e) => setFilterStatus(e.target.value)}
                                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                >
                                    <option value="all">All Status</option>
                                    <option value="achieved">Achieved</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="at_risk">At Risk</option>
                                    <option value="not_started">Not Started</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Link
                                href="/performance/sasaran-mutu/create"
                                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg"
                            >
                                <Plus className="h-4 w-4" />
                                Add New Target
                            </Link>
                            <button className="inline-flex items-center gap-2 rounded-lg border border-green-300/60 bg-white/70 px-4 py-2 text-sm font-semibold text-green-700 backdrop-blur-sm transition hover:bg-white dark:border-green-700/40 dark:bg-transparent dark:text-green-300">
                                <Download className="h-4 w-4" />
                                Export
                            </button>
                        </div>
                    </div>

                    {/* Statistics Cards */}
                    <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <div className="rounded-xl border border-white/40 bg-white/80 p-4 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Targets</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{monthlyStats.total}</p>
                                </div>
                                <Target className="h-8 w-8 text-gray-500" />
                            </div>
                        </div>

                        <div className="rounded-xl border border-white/40 bg-white/80 p-4 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Achieved</p>
                                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">{monthlyStats.achieved}</p>
                                </div>
                                <CheckCircle className="h-8 w-8 text-green-500" />
                            </div>
                        </div>

                        <div className="rounded-xl border border-white/40 bg-white/80 p-4 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">In Progress</p>
                                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{monthlyStats.in_progress}</p>
                                </div>
                                <Clock className="h-8 w-8 text-blue-500" />
                            </div>
                        </div>
                    </div>

                    {/* Targets List */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                            {months[currentMonth]} {currentYear} Targets
                        </h2>

                        {filteredTargets.length === 0 ? (
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-12 text-center shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <Target className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No targets found</h3>
                                <p className="text-gray-600 dark:text-gray-400">No quality targets found for the selected month and status filter.</p>
                            </div>
                        ) : (
                            <div className="grid gap-6 lg:grid-cols-2">
                                {filteredTargets.map((target: any) => (
                                    <div key={target.id} className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                                        {target.title}
                                                    </h3>
                                                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${getCategoryColor(target.category)}`}>
                                                        {getCategoryIcon(target.category)}
                                                        {target.category === 'medical' ? 'Medical' : 'Corporate'}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                                    {target.description}
                                                </p>
                                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                                    <span>Department: {target.department}</span>
                                                    <span>•</span>
                                                    <span>Assigned to: {target.assignedTo}</span>
                                                </div>
                                            </div>
                                            <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(target.status)}`}>
                                                {getStatusIcon(target.status)}
                                                {target.status.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 mb-4">
                                            <div>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">Target</p>
                                                <p className="font-semibold text-gray-900 dark:text-white">{target.target}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">Current</p>
                                                <p className="font-semibold text-gray-900 dark:text-white">{target.current}</p>
                                            </div>
                                        </div>

                                        {/* Progress Bar */}
                                        <div className="mb-4">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-xs text-gray-500 dark:text-gray-400">Progress</span>
                                                <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{target.progress}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                                                <div 
                                                    className={`h-2 rounded-full transition-all duration-300 ${
                                                        target.status === 'achieved' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                                                        target.status === 'in_progress' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                                                        target.status === 'at_risk' ? 'bg-gradient-to-r from-orange-500 to-red-500' :
                                                        'bg-gray-400'
                                                    }`}
                                                    style={{ width: `${target.progress}%` }}
                                                ></div>
                                            </div>
                                        </div>

                                        {/* Footer */}
                                        <div className="flex items-center justify-between pt-4 border-t border-gray-200/60 dark:border-slate-600">
                                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                                <p>Submitted by: {target.submittedBy}</p>
                                                <p>Deadline: {new Date(target.deadline).toLocaleDateString('id-ID')}</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <button 
                                                    onClick={() => handleViewTarget(target)}
                                                    className="rounded-lg border border-blue-300/60 bg-white/70 px-3 py-1 text-xs font-medium text-blue-700 backdrop-blur-sm transition hover:bg-white dark:border-blue-700/40 dark:bg-transparent dark:text-blue-300"
                                                    title="View Target"
                                                >
                                                    <Eye className="h-3 w-3" />
                                                </button>
                                                {isManager && (
                                                    <>
                                                        <button 
                                                            onClick={() => handleEditTarget(target)}
                                                            className="rounded-lg border border-green-300/60 bg-white/70 px-3 py-1 text-xs font-medium text-green-700 backdrop-blur-sm transition hover:bg-white dark:border-green-700/40 dark:bg-transparent dark:text-green-300"
                                                            title="Edit Target"
                                                        >
                                                            <Edit className="h-3 w-3" />
                                                        </button>
                                                        <button 
                                                            onClick={() => handleDeleteTarget(target)}
                                                            className="rounded-lg border border-red-300/60 bg-white/70 px-3 py-1 text-xs font-medium text-red-700 backdrop-blur-sm transition hover:bg-white dark:border-red-700/40 dark:bg-transparent dark:text-red-300"
                                                            title="Delete Target"
                                                        >
                                                            <Trash2 className="h-3 w-3" />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-12 text-center">
                        <div className="inline-flex items-center gap-4 rounded-2xl border border-white/40 bg-white/80 px-8 py-4 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <Link
                                href="/performance"
                                className="rounded-xl border border-blue-300/60 bg-white/70 px-6 py-2 text-sm font-semibold text-blue-700 backdrop-blur-sm transition hover:bg-white dark:border-blue-700/40 dark:bg-transparent dark:text-blue-300"
                            >
                                Back to Performance
                            </Link>
                            {isManager && (
                                <button className="rounded-xl bg-gradient-to-r from-green-600 to-blue-600 px-6 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg">
                                    <Upload className="mr-2 h-4 w-4 inline" />
                                    Bulk Import Targets
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}