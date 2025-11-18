import React, { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    Award,
    Trophy,
    Star,
    Target,
    CheckCircle,
    Users,
    Building,
    Calendar,
    Clock,
    Zap,
    TrendingUp,
    BarChart3,
    User,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';

// Define TypeScript interfaces
interface AchievementData {
    totalAchievements: number;
    completedMilestones: number;
    recognitionRate: number;
    topPerformers: number;
    achievementTrend: number;
}

interface Milestone {
    title: string;
    description: string;
    progress: number;
    target: number;
    completed: boolean;
    deadline: string;
}

interface Recognition {
    employee: string;
    achievement: string;
    date: string;
    type: string;
    department: string;
}

interface TopPerformer {
    name: string;
    achievements: number;
    recognitionRate: number;
    department: string;
    trend: number;
}

export default function AchievementReports() {
    const { myEmployee, auth, achievementData } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [dateRange, setDateRange] = useState('month');
    const [department, setDepartment] = useState('all');

    // Use real data from backend or fallback to mock data
    const achievements: AchievementData = achievementData?.summary || {
        totalAchievements: 42,
        completedMilestones: 28,
        recognitionRate: 87.3,
        topPerformers: 15,
        achievementTrend: 18.5
    };

    const milestones: Milestone[] = achievementData?.milestones || [
        { title: 'Q3 Task Completion', description: 'Complete 95% of assigned tasks', progress: 92, target: 95, completed: false, deadline: '2025-09-30' },
        { title: 'Team Collaboration', description: 'Achieve 100% team task completion', progress: 88, target: 100, completed: false, deadline: '2025-10-15' },
        { title: 'Quality Standards', description: 'Maintain 98% quality rating', progress: 96, target: 98, completed: false, deadline: '2025-10-31' },
        { title: 'Innovation Goals', description: 'Submit 5 process improvement suggestions', progress: 3, target: 5, completed: false, deadline: '2025-11-30' },
        { title: 'Training Completion', description: 'Complete all required training modules', progress: 100, target: 100, completed: true, deadline: '2025-08-31' }
    ];

    const recognitions: Recognition[] = achievementData?.recognitions || [
        { employee: 'Alex Thompson', achievement: 'Outstanding Q3 Performance', date: '2025-09-15', type: 'Performance', department: 'IT' },
        { employee: 'Dr. Sarah Wilson', achievement: 'Patient Care Excellence', date: '2025-09-10', type: 'Quality', department: 'Medical' },
        { employee: 'Maria Garcia', achievement: 'Process Innovation Award', date: '2025-09-05', type: 'Innovation', department: 'HR' },
        { employee: 'James Miller', achievement: 'Team Leadership', date: '2025-08-28', type: 'Leadership', department: 'Finance' },
        { employee: 'Lisa Chen', achievement: 'Customer Satisfaction', date: '2025-08-22', type: 'Service', department: 'IT' }
    ];

    const topPerformers: TopPerformer[] = achievementData?.topPerformers || [
        { name: 'Alex Thompson', achievements: 12, recognitionRate: 95.2, department: 'IT', trend: 12.3 },
        { name: 'Dr. Sarah Wilson', achievements: 9, recognitionRate: 92.7, department: 'Medical', trend: 8.7 },
        { name: 'Maria Garcia', achievements: 8, recognitionRate: 89.4, department: 'HR', trend: 5.2 },
        { name: 'James Miller', achievements: 7, recognitionRate: 87.1, department: 'Finance', trend: 3.8 },
        { name: 'Lisa Chen', achievements: 6, recognitionRate: 85.6, department: 'IT', trend: 1.9 }
    ];

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Reports', href: '/tasks/reports' },
        { title: 'Achievements', href: '/tasks/reports/achievements' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Achievement Reports - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="achievements"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                    <Award className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                        Achievement Reports
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Recognition and milestone tracking across the organization
                                    </p>
                                </div>
                            </div>
                            
                            {/* Report Controls */}
                            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                                <select 
                                    value={dateRange}
                                    onChange={(e) => setDateRange(e.target.value)}
                                    className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                                >
                                    <option value="week">This Week</option>
                                    <option value="month">This Month</option>
                                    <option value="quarter">This Quarter</option>
                                    <option value="year">This Year</option>
                                </select>
                                
                                <select 
                                    value={department}
                                    onChange={(e) => setDepartment(e.target.value)}
                                    className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[160px]"
                                >
                                    <option value="all">All Departments</option>
                                    <option value="it">Information Technology</option>
                                    <option value="medical">Medical Department</option>
                                    <option value="hr">Human Resources</option>
                                    <option value="finance">Finance</option>
                                </select>
                            </div>
                        </div>

                        {/* Achievement Overview Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                        <Trophy className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{achievements.totalAchievements}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Achievements</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Organization-wide achievements</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <Target className="h-5 w-5 text-green-600 dark:text-green-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{achievements.completedMilestones}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Completed Milestones</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Successfully achieved milestones</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                        <Star className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{achievements.recognitionRate}%</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Recognition Rate</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Percentage of recognized achievements</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                                        <Users className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{achievements.topPerformers}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Top Performers</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Employees with highest achievements</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center">
                                        <TrendingUp className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="text-2xl font-bold text-gray-900 dark:text-white">{Math.abs(achievements.achievementTrend)}%</span>
                                        {achievements.achievementTrend >= 0 ? (
                                            <ArrowUpRight className="h-4 w-4 text-green-500" />
                                        ) : (
                                            <ArrowDownRight className="h-4 w-4 text-red-500" />
                                        )}
                                    </div>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Achievement Trend</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Change from previous period</p>
                            </div>
                        </div>

                        {/* Milestones Progress */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Milestone Progress</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Key organizational milestones and their progress</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="space-y-6">
                                    {milestones.map((milestone: Milestone, index: number) => {
                                        const progressPercentage = (milestone.progress / milestone.target) * 100;
                                        return (
                                            <div key={index}>
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-8 w-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                            {milestone.completed ? (
                                                                <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                                                            ) : (
                                                                <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                                            )}
                                                        </div>
                                                        <div>
                                                            <span className="font-medium text-gray-900 dark:text-white">{milestone.title}</span>
                                                            <p className="text-xs text-gray-500 dark:text-gray-400">{milestone.description}</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">{milestone.progress}/{milestone.target}</span>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">Due: {milestone.deadline}</p>
                                                    </div>
                                                </div>
                                                
                                                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                                                    <div 
                                                        className={`h-2 rounded-full ${progressPercentage >= 100 ? 'bg-green-500' : progressPercentage >= 75 ? 'bg-blue-500' : 'bg-orange-500'}`}
                                                        style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                                                    ></div>
                                                </div>
                                                
                                                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                                                    <span>{Math.round(progressPercentage)}% complete</span>
                                                    <span>{milestone.completed ? 'Completed' : 'In Progress'}</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Recent Recognitions */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Recognitions</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Latest employee achievements and awards</p>
                                </div>
                                
                                <div className="p-6">
                                    <div className="space-y-4">
                                        {recognitions.map((recognition: Recognition, index: number) => {
                                            return (
                                                <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl hover:shadow-md transition-all duration-200">
                                                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                                                        {recognition.employee.charAt(0)}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center justify-between">
                                                            <h3 className="font-medium text-gray-900 dark:text-white">{recognition.employee}</h3>
                                                            <span className="text-xs text-gray-500 dark:text-gray-400">{recognition.date}</span>
                                                        </div>
                                                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{recognition.achievement}</p>
                                                        <div className="flex items-center gap-2 mt-2">
                                                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                                                <Award className="h-3 w-3" />
                                                                {recognition.type}
                                                            </span>
                                                            <span className="text-xs text-gray-500 dark:text-gray-400">{recognition.department}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Top Performers */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Top Performers</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Employees with highest achievement scores</p>
                                </div>
                                
                                <div className="p-6">
                                    <div className="space-y-4">
                                        {topPerformers.map((performer: TopPerformer, index: number) => {
                                            return (
                                                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl hover:shadow-md transition-all duration-200">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white text-sm font-bold">
                                                            {performer.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <h3 className="font-medium text-gray-900 dark:text-white">{performer.name}</h3>
                                                            <div className="flex items-center gap-2 mt-1">
                                                                <span className="text-xs text-gray-500 dark:text-gray-400">{performer.department}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="flex items-center justify-end gap-1">
                                                            <span className="text-sm font-bold text-gray-900 dark:text-white">{performer.achievements}</span>
                                                            <Trophy className="h-4 w-4 text-yellow-500" />
                                                        </div>
                                                        <div className="flex items-center justify-end gap-1 mt-1">
                                                            <span className="text-xs text-gray-600 dark:text-gray-400">{performer.recognitionRate}%</span>
                                                            {performer.trend >= 0 ? (
                                                                <ArrowUpRight className="h-3 w-3 text-green-500" />
                                                            ) : (
                                                                <ArrowDownRight className="h-3 w-3 text-red-500" />
                                                            )}
                                                            <span className="text-xs text-gray-500 dark:text-gray-400">{Math.abs(performer.trend)}%</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}