import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { AlertCircle, ArrowLeft, Plus, Target, Trash2, TrendingUp, Star } from 'lucide-react';
import React, { useState } from 'react';

interface SetNewGoalsProps {
    myEmployee: any;
    auth: {
        user: any;
    };
}

interface Goal {
    id: string;
    title: string;
    description: string;
    category: string;
    target_value: string;
    current_value: string;
    unit: string;
    deadline: string;
    priority: string;
    weight: number;
    kpis: string[];
}

export default function SetNewGoals({ myEmployee, auth }: SetNewGoalsProps) {
    // Detect staff type based on employee data
    const isUserMedicalStaff = myEmployee?.position?.toLowerCase().includes('doctor') || 
                              myEmployee?.position?.toLowerCase().includes('nurse') ||
                              myEmployee?.position?.toLowerCase().includes('medical') ||
                              myEmployee?.department?.toLowerCase().includes('medical');
    
    const [staffType, setStaffType] = useState<'medical' | 'corporate'>(isUserMedicalStaff ? 'medical' : 'corporate');
    const [goals, setGoals] = useState<Goal[]>([
        {
            id: '1',
            title: '',
            description: '',
            category: 'department',
            target_value: '',
            current_value: '',
            unit: '',
            deadline: '',
            priority: 'medium',
            weight: 40,
            kpis: [''],
        },
        {
            id: '2',
            title: '',
            description: '',
            category: 'individual',
            target_value: '',
            current_value: '',
            unit: '',
            deadline: '',
            priority: 'medium',
            weight: 30,
            kpis: [''],
        },
        {
            id: '3',
            title: '',
            description: '',
            category: 'team_project',
            target_value: '',
            current_value: '',
            unit: '',
            deadline: '',
            priority: 'medium',
            weight: 30,
            kpis: [''],
        },
    ]);

    const { data, setData, post, processing, errors } = useForm({
        period: '2025',
        review_cycle: 'quarterly',
    });

    const categories = [
        { value: 'department', label: 'Department Goals (40%)', description: 'Departmental objectives and targets', weight: 40 },
        { value: 'individual', label: 'Individual Goals (30%)', description: 'Personal performance and skill development', weight: 30 },
        { value: 'team_project', label: 'Team/Project Goals (30%)', description: 'Collaborative and project-based objectives', weight: 30 },
    ];

    // Different goal templates for medical vs corporate staff
    const goalTemplates = {
        medical: {
            department: [
                { title: 'Patient Satisfaction Rate', description: 'Maintain patient satisfaction above 4.5/5', target: '4.5/5' },
                { title: 'Clinical Quality Indicators', description: 'Meet departmental clinical quality standards', target: '95%' },
                { title: 'Patient Safety Metrics', description: 'Achieve zero preventable incidents', target: '0 incidents' }
            ],
            individual: [
                { title: 'Medical Knowledge Update', description: 'Complete continuing medical education hours', target: '40 hours' },
                { title: 'Patient Care Excellence', description: 'Maintain high patient care ratings', target: '4.8/5' },
                { title: 'Clinical Skill Development', description: 'Master new medical procedures or techniques', target: '2 new skills' }
            ],
            team_project: [
                { title: 'Interdisciplinary Collaboration', description: 'Participate in multidisciplinary care teams', target: '90% participation' },
                { title: 'Medical Research Projects', description: 'Contribute to clinical research initiatives', target: '1 project' },
                { title: 'Peer Consultation', description: 'Provide expert consultation to colleagues', target: '95% availability' }
            ]
        },
        corporate: {
            department: [
                { title: 'Operational Efficiency', description: 'Improve department operational efficiency', target: '15% improvement' },
                { title: 'Cost Management', description: 'Achieve budget targets and cost control', target: '98% of budget' },
                { title: 'Process Improvement', description: 'Implement process optimization initiatives', target: '3 improvements' }
            ],
            individual: [
                { title: 'Professional Development', description: 'Complete relevant training and certifications', target: '2 certifications' },
                { title: 'Performance KPIs', description: 'Meet individual performance indicators', target: '90% achievement' },
                { title: 'Innovation Initiatives', description: 'Propose and implement innovative solutions', target: '1 initiative' }
            ],
            team_project: [
                { title: 'Cross-Department Projects', description: 'Lead or participate in cross-functional projects', target: '1 major project' },
                { title: 'Team Collaboration', description: 'Enhance team productivity and collaboration', target: '20% improvement' },
                { title: 'Knowledge Sharing', description: 'Facilitate knowledge transfer and training', target: '4 sessions' }
            ]
        }
    };

    // ... existing priorities and units arrays ...

    const addGoal = () => {
        const newGoal: Goal = {
            id: Date.now().toString(),
            title: '',
            description: '',
            category: 'department',
            target_value: '',
            current_value: '',
            unit: '',
            deadline: '',
            priority: 'medium',
            weight: 40,
            kpis: [''],
        };
        setGoals([...goals, newGoal]);
    };

    const updateGoal = (id: string, field: keyof Goal, value: any) => {
        setGoals(goals.map((goal) => {
            if (goal.id === id) {
                const updatedGoal = { ...goal, [field]: value };
                // Auto-update weight when category changes
                if (field === 'category') {
                    const category = categories.find(c => c.value === value);
                    updatedGoal.weight = category?.weight || 0;
                }
                return updatedGoal;
            }
            return goal;
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Post directly with goals data
        post('/performance/set-new-goals', {
            preserveScroll: true,
            onSuccess: () => {
                console.log('Goals saved successfully');
            }
        });
    };

    const totalWeight = goals.reduce((sum, goal) => sum + goal.weight, 0);
    const isWeightValid = totalWeight === 100;

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Performance', href: '/performance' },
        { title: 'Set New Goals', href: '/performance/set-new-goals' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Set New Goals - HRIS Rumah Sakit Mata" />

            <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                <div className="container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <Link href="/performance" className="mb-4 inline-flex items-center text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Performance
                        </Link>

                        <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <div className="flex items-center justify-center gap-3 mb-4">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center">
                                    <Target className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Set New Goals & KPIs</h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Define weighted performance objectives with specific targets and KPIs
                                    </p>
                                </div>
                            </div>

                            {/* Weight Distribution Info */}
                            <div className="grid grid-cols-3 gap-4 mt-6">
                                <div className="text-center p-3 bg-blue-50 rounded-lg dark:bg-blue-900/20">
                                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">40%</div>
                                    <div className="text-sm text-blue-700 dark:text-blue-300">Department Goals</div>
                                </div>
                                <div className="text-center p-3 bg-green-50 rounded-lg dark:bg-green-900/20">
                                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">30%</div>
                                    <div className="text-sm text-green-700 dark:text-green-300">Individual Goals</div>
                                </div>
                                <div className="text-center p-3 bg-purple-50 rounded-lg dark:bg-purple-900/20">
                                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">30%</div>
                                    <div className="text-sm text-purple-700 dark:text-purple-300">Team/Project Goals</div>
                                </div>
                            </div>

                            {/* Weight Status */}
                            <div className="mt-4 text-center">
                                <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                                    isWeightValid 
                                        ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300' 
                                        : 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-300'
                                }`}>
                                    <Star className="h-4 w-4" />
                                    Total Weight: {totalWeight}% {isWeightValid ? '✓' : '⚠️'}
                                </div>
                            </div>

                            {myEmployee && (
                                <div className="mt-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-800/50">
                                    <div className="flex items-center justify-center">
                                        <TrendingUp className="mr-3 h-5 w-5 text-gray-500" />
                                        <div className="text-center">
                                            <p className="font-medium text-gray-900 dark:text-white">{myEmployee.name}</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                                {myEmployee.position} • {myEmployee.department}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Form */}
                    <div className="rounded-2xl border border-white/40 bg-white/80 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                        <form onSubmit={handleSubmit} className="space-y-8 p-8">
                            {/* Period Settings */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <label htmlFor="period" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Performance Period *
                                    </label>
                                    <select
                                        id="period"
                                        value={data.period}
                                        onChange={(e) => setData('period', e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        required
                                    >
                                        <option value="2025">2025</option>
                                        <option value="2026">2026</option>
                                        <option value="2027">2027</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="review_cycle" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Review Cycle *
                                    </label>
                                    <select
                                        id="review_cycle"
                                        value={data.review_cycle}
                                        onChange={(e) => setData('review_cycle', e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        required
                                    >
                                        <option value="quarterly">Quarterly</option>
                                        <option value="biannual">Biannual</option>
                                        <option value="annual">Annual</option>
                                    </select>
                                </div>
                            </div>

                            {/* Staff Type Selector */}
                            <div className="mb-6">
                                <label className="mb-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Staff Type *
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setStaffType('medical')}
                                        className={`rounded-xl border-2 p-4 text-left transition-all ${
                                            staffType === 'medical'
                                                ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300'
                                                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300'
                                        }`}
                                    >
                                        <div className="text-lg font-semibold">Medical Staff</div>
                                        <div className="text-sm opacity-75">Doctors, Nurses, Medical Personnel</div>
                                        <div className="mt-2 text-xs">Patient care, clinical excellence, medical research</div>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setStaffType('corporate')}
                                        className={`rounded-xl border-2 p-4 text-left transition-all ${
                                            staffType === 'corporate'
                                                ? 'border-green-500 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300'
                                                : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300'
                                        }`}
                                    >
                                        <div className="text-lg font-semibold">Corporate Staff</div>
                                        <div className="text-sm opacity-75">Administration, Management, Support</div>
                                        <div className="mt-2 text-xs">Operations, efficiency, business objectives</div>
                                    </button>
                                </div>
                            </div>
                            <div>
                                <div className="mb-6 flex items-center justify-between">
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Weighted Performance Goals</h3>
                                    <button
                                        type="button"
                                        onClick={addGoal}
                                        className="inline-flex items-center rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg"
                                    >
                                        <Plus className="mr-2 h-4 w-4" />
                                        Add Goal
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    {goals.map((goal, goalIndex) => (
                                        <div key={goal.id} className="rounded-xl border border-gray-200/60 bg-white/60 p-6 shadow-sm backdrop-blur-sm dark:border-slate-600 dark:bg-slate-700/60">
                                            <div className="mb-4 flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                                                        Goal {goalIndex + 1}
                                                    </h4>
                                                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                                                        goal.category === 'department' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300' :
                                                        goal.category === 'individual' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300' :
                                                        'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300'
                                                    }`}>
                                                        Weight: {goal.weight}%
                                                    </span>
                                                </div>
                                                {goals.length > 3 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => setGoals(goals.filter(g => g.id !== goal.id))}
                                                        className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                )}
                                            </div>

                                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
                                                <div>
                                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Category *</label>
                                                    <select
                                                        value={goal.category}
                                                        onChange={(e) => updateGoal(goal.id, 'category', e.target.value)}
                                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                                        required
                                                    >
                                                        {categories.map((category) => (
                                                            <option key={category.value} value={category.value}>
                                                                {category.label}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                        {categories.find(c => c.value === goal.category)?.description}
                                                    </p>
                                                </div>

                                                <div>
                                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Goal Title *</label>
                                                    <input
                                                        type="text"
                                                        value={goal.title}
                                                        onChange={(e) => updateGoal(goal.id, 'title', e.target.value)}
                                                        placeholder="e.g., Improve department efficiency"
                                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                                        required
                                                    />
                                                </div>
                                            </div>

                                            <div className="mb-4">
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Description *</label>
                                                <textarea
                                                    rows={3}
                                                    value={goal.description}
                                                    onChange={(e) => updateGoal(goal.id, 'description', e.target.value)}
                                                    placeholder="Describe your goal in detail and how it will be measured..."
                                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                                    required
                                                />
                                            </div>

                                            {/* Target and Current Values */}
                                            <div className="grid grid-cols-2 gap-4 mb-4">
                                                <div>
                                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Target Value *</label>
                                                    <input
                                                        type="text"
                                                        value={goal.target_value}
                                                        onChange={(e) => updateGoal(goal.id, 'target_value', e.target.value)}
                                                        placeholder="100"
                                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                                        required
                                                    />
                                                </div>

                                                <div>
                                                    <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Deadline *</label>
                                                    <input
                                                        type="date"
                                                        value={goal.deadline}
                                                        onChange={(e) => updateGoal(goal.id, 'deadline', e.target.value)}
                                                        min={new Date().toISOString().split('T')[0]}
                                                        className="w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                                        required
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Info Box */}
                            <div className="rounded-xl border border-blue-200/60 bg-blue-50/60 p-4 dark:border-blue-700/40 dark:bg-blue-900/20">
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <AlertCircle className="h-5 w-5 text-blue-500" />
                                    </div>
                                    <div className="ml-3">
                                        <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">Weighted Goal Guidelines</h3>
                                        <div className="mt-2 text-sm text-blue-700 dark:text-blue-300">
                                            <ul className="list-inside list-disc space-y-1">
                                                <li>Department Goals (40%): Focus on departmental KPIs and team objectives</li>
                                                <li>Individual Goals (30%): Personal skill development and performance metrics</li>
                                                <li>Team/Project Goals (30%): Collaborative projects and cross-functional work</li>
                                                <li>Ensure total weight equals 100% for balanced performance evaluation</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="flex justify-end space-x-4">
                                <Link
                                    href="/performance"
                                    className="rounded-xl border border-gray-300/60 bg-white/70 px-6 py-3 text-sm font-semibold text-gray-700 backdrop-blur-sm transition hover:bg-white dark:border-gray-600/40 dark:bg-transparent dark:text-gray-300"
                                >
                                    Cancel
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing || !isWeightValid}
                                    className="rounded-xl bg-gradient-to-r from-green-600 to-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing ? 'Saving Goals...' : 'Save Weighted Goals'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}