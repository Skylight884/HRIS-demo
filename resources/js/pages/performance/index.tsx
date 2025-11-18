import React, { useState } from 'react';
import { Head, usePage, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import {
    Target, 
    Calendar, 
    MessageSquare, 
    BarChart3, 
    TrendingUp, 
    Award,
    Clock,
    CheckCircle,
    AlertCircle,
    Star,
    Eye,
    Info,
    HelpCircle
} from 'lucide-react';

export default function Performance() {
    const { myEmployee, auth } = usePage().props as any;
    const isUser = auth?.user?.role === 'user';
    const [activeTab, setActiveTab] = useState('overview');
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

    // Mock data for demonstration - yearly KPI system with dual feedback
    const mockData = {
        kpiYear: selectedYear,
        targets: [
            {
                id: 1,
                title: 'Annual Sales Target Achievement',
                target: '85%',
                current: '78%',
                status: 'in_progress',
                deadline: `${selectedYear}-12-31`,
                category: 'Department Goals',
                weight: 40, // Department weight
                directSupervisorRating: 4.2,
                indirectSupervisorRating: 4.0,
                selfRating: 4.5,
                averageRating: 4.23,
                directSupervisorName: 'Alex Thompson',
                indirectSupervisorName: 'Dr. Sarah Wilson',
                lastUpdated: '2024-12-15'
            },
            {
                id: 2,
                title: 'Individual Performance Metrics',
                target: '4.5/5.0',
                current: '4.3/5.0',
                status: 'on_track',
                deadline: `${selectedYear}-12-31`,
                category: 'Individual Goals',
                weight: 30, // Individual weight
                directSupervisorRating: 4.1,
                indirectSupervisorRating: 4.3,
                selfRating: 4.2,
                averageRating: 4.2,
                directSupervisorName: 'Alex Thompson',
                indirectSupervisorName: 'Dr. Sarah Wilson',
                lastUpdated: '2024-12-10'
            },
            {
                id: 3,
                title: 'Team Project Completion Rate',
                target: '90%',
                current: '92%',
                status: 'exceeded',
                deadline: `${selectedYear}-12-31`,
                category: 'Team/Project Goals',
                weight: 30, // Team/Project weight
                directSupervisorRating: 4.7,
                indirectSupervisorRating: 4.5,
                selfRating: 4.4,
                averageRating: 4.53,
                directSupervisorName: 'Alex Thompson',
                indirectSupervisorName: 'Dr. Sarah Wilson',
                lastUpdated: '2024-12-12'
            }
        ],
        yearlyReviews: [
            {
                id: 1,
                period: `Annual Review - ${selectedYear}`,
                date: `${selectedYear}-12-31`,
                status: selectedYear === new Date().getFullYear() ? 'in_progress' : 'completed',
                score: selectedYear === new Date().getFullYear() ? null : 84,
                feedback: selectedYear === new Date().getFullYear() ? null : 'Excellent performance throughout the year. Shows strong leadership and dedication.',
                directSupervisorScore: selectedYear === new Date().getFullYear() ? null : 86,
                indirectSupervisorScore: selectedYear === new Date().getFullYear() ? null : 82,
                selfAssessmentScore: selectedYear === new Date().getFullYear() ? null : 85
            },
            {
                id: 2,
                period: `Annual Review - ${selectedYear - 1}`,
                date: `${selectedYear - 1}-12-31`,
                status: 'completed',
                score: 82,
                feedback: 'Good performance overall. Met most targets and showed improvement in key areas.',
                directSupervisorScore: 83,
                indirectSupervisorScore: 81,
                selfAssessmentScore: 82
            }
        ],
        dualFeedback: {
            directSupervisor: {
                name: 'Alex Thompson',
                position: 'Department Manager',
                relationship: 'Direct Supervisor',
                lastFeedback: '2024-12-15',
                rating: 4.2,
                feedback: 'Excellent work ethic and dedication. Shows strong leadership potential and consistently meets deadlines.',
                areas: ['Leadership', 'Time Management', 'Technical Skills']
            },
            indirectSupervisor: {
                name: 'Dr. Sarah Wilson',
                position: 'Medical Director',
                relationship: 'Indirect Supervisor',
                lastFeedback: '2024-12-10',
                rating: 4.1,
                feedback: 'Demonstrates good collaboration across departments. Needs improvement in strategic planning.',
                areas: ['Strategic Planning', 'Cross-Department Collaboration', 'Problem Solving']
            }
        },
        assessmentResults: {
            overallScore: 84,
            yearlyTrend: [
                { year: selectedYear - 3, score: 76 },
                { year: selectedYear - 2, score: 79 },
                { year: selectedYear - 1, score: 82 },
                { year: selectedYear, score: selectedYear === new Date().getFullYear() ? 84 : 84 }
            ],
            categoryScores: [
                { category: 'Department Goals (40%)', score: 78, weight: 40 },
                { category: 'Individual Goals (30%)', score: 86, weight: 30 },
                { category: 'Team/Project Goals (30%)', score: 92, weight: 30 }
            ],
            weightedOverallScore: Math.round((78 * 0.4) + (86 * 0.3) + (92 * 0.3)) // Weighted calculation
        }
    };

    const downloadPerformanceReport = () => {
        // Create a performance report content
        const reportContent = `
Performance Report - ${myEmployee?.name || 'Employee'}
Department: ${myEmployee?.department || 'N/A'}
Position: ${myEmployee?.position || 'N/A'}
Date: ${new Date().toLocaleDateString()}
Year: ${selectedYear}

OVERALL PERFORMANCE SCORE: ${mockData.assessmentResults.overallScore}/100
WEIGHTED OVERALL SCORE: ${mockData.assessmentResults.weightedOverallScore}/100

YEARLY KPI TARGETS:
${mockData.targets.map(target => 
    `• ${target.title}: ${target.current}/${target.target} (${target.status}) - Weight: ${target.weight}%`
).join('\n')}

DUAL FEEDBACK SYSTEM:
• Direct Supervisor (${mockData.dualFeedback.directSupervisor.name}): ${mockData.dualFeedback.directSupervisor.rating}/5 stars
  ${mockData.dualFeedback.directSupervisor.feedback}

• Indirect Supervisor (${mockData.dualFeedback.indirectSupervisor.name}): ${mockData.dualFeedback.indirectSupervisor.rating}/5 stars
  ${mockData.dualFeedback.indirectSupervisor.feedback}

YEARLY REVIEWS:
${mockData.yearlyReviews.map(review => 
    `• ${review.period}: ${review.score ? review.score + '/100' : 'Pending'} - ${review.feedback || 'No feedback yet'}`
).join('\n')}

CATEGORY SCORES (Weighted):
${mockData.assessmentResults.categoryScores.map(category => 
    `• ${category.category}: ${category.score}/100`
).join('\n')}

PERFORMANCE TREND (Last 4 Years):
${mockData.assessmentResults.yearlyTrend.map(trend => 
    `• ${trend.year}: ${trend.score}/100`
).join('\n')}
        `;

        // Create and download the file
        const blob = new Blob([reportContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `performance-report-${myEmployee?.name?.toLowerCase().replace(/\s+/g, '-') || 'employee'}-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    };

    // Handle KPI target view
    const handleViewKpiTarget = (targetId: number) => {
        router.get(route('performance.kpi.show', targetId));
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'exceeded': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
            case 'on_track': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
            case 'in_progress': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
            case 'at_risk': return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400';
            default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'exceeded': return <CheckCircle className="h-4 w-4" />;
            case 'on_track': return <TrendingUp className="h-4 w-4" />;
            case 'in_progress': return <Clock className="h-4 w-4" />;
            case 'at_risk': return <AlertCircle className="h-4 w-4" />;
            default: return <Clock className="h-4 w-4" />;
        }
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Penilaian Kinerja', href: '/performance' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Penilaian Kinerja - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-cyan-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Penilaian Kinerja
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                            Monitor your performance targets, track KPI achievements, and review feedback from supervisors
                        </p>
                    </div>

                    {/* User Summary Card */}
                    {isUser && myEmployee && (
                        <div className="mb-8 overflow-hidden rounded-3xl border border-blue-200/40 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-xl backdrop-blur-xl dark:border-blue-900/30 dark:from-slate-900/80 dark:via-blue-900/20 dark:to-green-900/20">
                            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                <div>
                                    <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                                        {myEmployee.name}
                                    </h2>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {myEmployee.position} • {myEmployee.department}
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                            {mockData.assessmentResults.overallScore}
                                        </div>
                                        <div className="text-sm text-gray-600 dark:text-gray-400">Overall Score</div>
                                    </div>
                                    <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center">
                                    <Award className="h-6 w-6 text-white" />
                                </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Main Content Grid */}
                    <div className="grid gap-8 lg:grid-cols-2">
                        {/* Target & KPI Section */}
                        <div className="space-y-6">
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center">
                                        <Target className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                            Yearly KPI Targets ({selectedYear})
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Annual performance targets with weighted scoring and dual feedback
                                        </p>
                                    </div>
                                </div>

                                {/* Year Selector */}
                                <div className="mb-4">
                                    <select 
                                        value={selectedYear} 
                                        onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                                        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    >
                                        <option value={new Date().getFullYear()}>{new Date().getFullYear()}</option>
                                        <option value={new Date().getFullYear() - 1}>{new Date().getFullYear() - 1}</option>
                                        <option value={new Date().getFullYear() - 2}>{new Date().getFullYear() - 2}</option>
                                    </select>
                                </div>

                                {/* Author: Assistant - KPI Explanation */}
                                <div className="mb-4 rounded-lg border border-blue-200/60 bg-blue-50/60 p-3 dark:border-blue-700/40 dark:bg-blue-900/20">
                                    <div className="flex items-start gap-2">
                                        <Info className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5" />
                                        <div className="text-sm">
                                            <p className="text-blue-800 dark:text-blue-200 mb-1">
                                                <strong>📊 What are KPIs?</strong>
                                            </p>
                                            <p className="text-blue-700 dark:text-blue-300 text-xs mb-2">
                                                Key Performance Indicators (KPIs) are yearly targets that measure your performance across three categories:
                                            </p>
                                            <div className="text-xs text-blue-600 dark:text-blue-400 space-y-1">
                                                <div>• <strong>Department Goals (40%)</strong>: Team and department objectives</div>
                                                <div>• <strong>Individual Goals (30%)</strong>: Your personal performance targets</div>
                                                <div>• <strong>Team/Project Goals (30%)</strong>: Collaborative project achievements</div>
                                            </div>
                                            <p className="mt-2 text-xs text-blue-700 dark:text-blue-300">
                                                🎯 Click "View Details" on any KPI to see detailed progress, feedback, and quarterly milestones.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {mockData.targets.map((target) => (
                                        <div key={target.id} className="rounded-xl border border-gray-200/60 bg-white/60 p-4 dark:border-slate-600 dark:bg-slate-700/60">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <h4 className="font-semibold text-gray-900 dark:text-white">
                                                        {target.title}
                                                    </h4>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                                        {target.category} • Weight: {target.weight}%
                                                    </p>
                                                </div>
                                                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(target.status)}`}>
                                                    {getStatusIcon(target.status)}
                                                    {target.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                </span>
                                            </div>
                                            
                                            <div className="grid grid-cols-2 gap-4 mb-3">
                                                <div>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">Target</p>
                                                    <p className="font-semibold text-gray-900 dark:text-white">{target.target}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">Current</p>
                                                    <p className="font-semibold text-gray-900 dark:text-white">{target.current}</p>
                                                </div>
                                            </div>

                                            {/* Dual Feedback Ratings */}
                                            <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                                                <div className="bg-blue-50 rounded-lg p-2 dark:bg-blue-900/20">
                                                    <p className="text-gray-600 dark:text-gray-400">Direct Supervisor</p>
                                                    <p className="font-bold text-blue-600 dark:text-blue-400">{target.directSupervisorRating}/5</p>
                                                </div>
                                                <div className="bg-purple-50 rounded-lg p-2 dark:bg-purple-900/20">
                                                    <p className="text-gray-600 dark:text-gray-400">Indirect Supervisor</p>
                                                    <p className="font-bold text-green-600 dark:text-green-400">{target.indirectSupervisorRating}/5</p>
                                                </div>
                                                <div className="bg-green-50 rounded-lg p-2 dark:bg-green-900/20">
                                                    <p className="text-gray-600 dark:text-gray-400">Average Rating</p>
                                                    <p className="font-bold text-green-600 dark:text-green-400">{target.averageRating}/5</p>
                                                </div>
                                            </div>

                                            <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                                                <div 
                                                    className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                                                    style={{ 
                                                        width: `${Math.min(100, (parseFloat(target.current) / parseFloat(target.target)) * 100)}%` 
                                                    }}
                                                ></div>
                                            </div>
                                            
                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                                Last Updated: {new Date(target.lastUpdated).toLocaleDateString('id-ID')}
                                            </p>
                                            
                                            <button 
                                                onClick={() => handleViewKpiTarget(target.id)}
                                                className="mt-2 inline-flex items-center gap-1 rounded-lg bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700 hover:bg-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:hover:bg-blue-900/30"
                                            >
                                                <Eye className="h-3 w-3" />
                                                View Details
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Yearly Reviews */}
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center">
                                        <Calendar className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                            Yearly Reviews
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Annual performance reviews with dual supervisor assessment
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {mockData.yearlyReviews.map((review) => (
                                        <div key={review.id} className="rounded-xl border border-gray-200/60 bg-white/60 p-4 dark:border-slate-600 dark:bg-slate-700/60">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <h4 className="font-semibold text-gray-900 dark:text-white">
                                                        {review.period}
                                                    </h4>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                                        {new Date(review.date).toLocaleDateString('id-ID')}
                                                    </p>
                                                </div>
                                                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
                                                    review.status === 'completed' 
                                                        ? 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400'
                                                        : 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400'
                                                }`}>
                                                    {review.status === 'completed' ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                                                    {review.status === 'completed' ? 'Completed' : 'In Progress'}
                                                </span>
                                            </div>
                                            
                                            {review.status === 'completed' && (
                                                <>
                                                    <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                                                        <div className="bg-blue-50 rounded-lg p-2 dark:bg-blue-900/20">
                                                            <p className="text-gray-600 dark:text-gray-400">Direct Supervisor</p>
                                                            <p className="font-bold text-blue-600 dark:text-blue-400">{review.directSupervisorScore}/100</p>
                                                        </div>
                                                        <div className="bg-green-50 rounded-lg p-2 dark:bg-green-900/20">
                                                            <p className="text-gray-600 dark:text-gray-400">Indirect Supervisor</p>
                                                            <p className="font-bold text-green-600 dark:text-green-400">{review.indirectSupervisorScore}/100</p>
                                                        </div>
                                                        <div className="bg-green-50 rounded-lg p-2 dark:bg-green-900/20">
                                                            <p className="text-gray-600 dark:text-gray-400">Final Score</p>
                                                            <p className="font-bold text-green-600 dark:text-green-400">{review.score}/100</p>
                                                        </div>
                                                    </div>
                                                    <p className="text-sm text-gray-700 dark:text-gray-300">
                                                        {review.feedback}
                                                    </p>
                                                </>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            {/* Dual Supervisor Feedback */}
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                                        <MessageSquare className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                            Dual Supervisor Feedback
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Feedback from direct and indirect supervisors
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {/* Direct Supervisor */}
                                    <div className="rounded-xl border border-blue-200/60 bg-blue-50/60 p-4 dark:border-blue-700/40 dark:bg-blue-900/20">
                                        <div className="flex items-center justify-between mb-3">
                                            <div>
                                                <h4 className="font-semibold text-blue-900 dark:text-blue-100">
                                                    {mockData.dualFeedback.directSupervisor.name}
                                                </h4>
                                                <p className="text-sm text-blue-700 dark:text-blue-300">
                                                    {mockData.dualFeedback.directSupervisor.position} • {mockData.dualFeedback.directSupervisor.relationship}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star 
                                                        key={i} 
                                                        className={`h-4 w-4 ${
                                                            i < mockData.dualFeedback.directSupervisor.rating 
                                                                ? 'text-yellow-400 fill-current' 
                                                                : 'text-gray-300 dark:text-gray-600'
                                                        }`} 
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                        
                                        <p className="text-sm text-blue-800 dark:text-blue-200 mb-3">
                                            {mockData.dualFeedback.directSupervisor.feedback}
                                        </p>
                                        
                                        <div className="flex flex-wrap gap-2">
                                            {mockData.dualFeedback.directSupervisor.areas.map((area, index) => (
                                                <span 
                                                    key={index}
                                                    className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700 dark:bg-blue-800/40 dark:text-blue-300"
                                                >
                                                    {area}
                                                </span>
                                            ))}
                                        </div>
                                        
                                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">
                                            Last updated: {new Date(mockData.dualFeedback.directSupervisor.lastFeedback).toLocaleDateString('id-ID')}
                                        </p>
                                    </div>

                                    {/* Indirect Supervisor */}
                                    <div className="rounded-xl border border-green-200/60 bg-green-50/60 p-4 dark:border-green-700/40 dark:bg-green-900/20">
                                        <div className="flex items-center justify-between mb-3">
                                            <div>
                                                <h4 className="font-semibold text-green-900 dark:text-green-100">
                                                    {mockData.dualFeedback.indirectSupervisor.name}
                                                </h4>
                                                <p className="text-sm text-green-700 dark:text-green-300">
                                                    {mockData.dualFeedback.indirectSupervisor.position} • {mockData.dualFeedback.indirectSupervisor.relationship}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star 
                                                        key={i} 
                                                        className={`h-4 w-4 ${
                                                            i < mockData.dualFeedback.indirectSupervisor.rating 
                                                                ? 'text-yellow-400 fill-current' 
                                                                : 'text-gray-300 dark:text-gray-600'
                                                        }`} 
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                        
                                        <p className="text-sm text-green-800 dark:text-green-200 mb-3">
                                            {mockData.dualFeedback.indirectSupervisor.feedback}
                                        </p>
                                        
                                        <div className="flex flex-wrap gap-2">
                                            {mockData.dualFeedback.indirectSupervisor.areas.map((area, index) => (
                                                <span 
                                                    key={index}
                                                    className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700 dark:bg-green-800/40 dark:text-green-300"
                                                >
                                                    {area}
                                                </span>
                                            ))}
                                        </div>
                                        
                                        <p className="text-xs text-green-600 dark:text-green-400 mt-2">
                                            Last updated: {new Date(mockData.dualFeedback.indirectSupervisor.lastFeedback).toLocaleDateString('id-ID')}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Assessment Results Recap */}
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                                        <BarChart3 className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                            Assessment Results
                                        </h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            Weighted performance summary and yearly trends
                                        </p>
                                    </div>
                                </div>

                                {/* Weighted Overall Score */}
                                <div className="mb-6 text-center">
                                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                                        {mockData.assessmentResults.weightedOverallScore}
                                    </div>
                                    <div className="text-sm text-gray-600 dark:text-gray-400">Weighted Overall Score</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-500">
                                        (Based on weighted category performance)
                                    </div>
                                </div>

                                {/* Category Scores */}
                                <div className="space-y-3 mb-6">
                                    {mockData.assessmentResults.categoryScores.map((category, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <span className="text-sm text-gray-700 dark:text-gray-300">
                                                {category.category}
                                            </span>
                                            <div className="flex items-center gap-2">
                                                <div className="w-20 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                                                    <div 
                                                        className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                                                        style={{ width: `${category.score}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm font-semibold text-gray-900 dark:text-white w-8 text-right">
                                                    {category.score}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Performance Trend */}
                                <div className="border-t border-gray-200/60 pt-4 dark:border-slate-600">
                                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                                        Yearly Performance Trend
                                    </h4>
                                    <div className="flex items-end justify-between h-20">
                                        {mockData.assessmentResults.yearlyTrend.map((trend, index) => (
                                            <div key={index} className="flex flex-col items-center">
                                                <div 
                                                    className="w-8 bg-gradient-to-b from-blue-500 to-green-500 rounded-t-sm transition-all duration-300"
                                                    style={{ height: `${(trend.score / 100) * 60}px` }}
                                                ></div>
                                                <span className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                                    {trend.year}
                                                </span>
                                                <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                                                    {trend.score}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-12 text-center">
                        <div className="inline-flex items-center gap-4 rounded-2xl border border-white/40 bg-white/80 px-8 py-4 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <Link
                                href="/performance/request-review-meeting"
                                className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg"
                            >
                                Request Review Meeting
                            </Link>
                            {/* Supervisor-only link */}
                            {['manager', 'admin', 'director'].includes(auth?.user?.role) && (
                                <Link
                                    href="/performance/supervisor-feedback"
                                    className="rounded-xl bg-gradient-to-r from-green-600 to-blue-600 px-6 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg"
                                >
                                    Give Staff Feedback
                                </Link>
                            )}
                            <button 
                                onClick={() => downloadPerformanceReport()}
                                className="rounded-xl border border-blue-300/60 bg-white/70 px-6 py-2 text-sm font-semibold text-blue-700 backdrop-blur-sm transition hover:bg-white dark:border-blue-700/40 dark:bg-transparent dark:text-blue-300"
                            >
                                Download Report
                            </button>
                            <Link
                                href="/performance/kpi-dictionary"
                                className="rounded-xl border border-blue-300/60 bg-white/70 px-6 py-2 text-sm font-semibold text-blue-700 backdrop-blur-sm transition hover:bg-white dark:border-blue-700/40 dark:bg-transparent dark:text-blue-300"
                            >
                                📚 KPI Dictionary
                            </Link>
                            <Link
                                href="/performance/task-dictionary"
                                className="rounded-xl border border-green-300/60 bg-white/70 px-6 py-2 text-sm font-semibold text-green-700 backdrop-blur-sm transition hover:bg-white dark:border-green-700/40 dark:bg-transparent dark:text-green-300"
                            >
                                📋 Task Guide
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}