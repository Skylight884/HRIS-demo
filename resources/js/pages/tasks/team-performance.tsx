import React, { useState } from 'react';
import { Head, usePage, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    TrendingUp,
    BarChart3,
    PieChart,
    LineChart,
    Target,
    CheckCircle,
    Clock,
    AlertTriangle,
    Users,
    Award,
    Calendar,
    Filter,
    Download,
    Search,
    User
} from 'lucide-react';

export default function TeamPerformance() {
    const { myEmployee, auth } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [dateRange, setDateRange] = useState('month');
    const [department, setDepartment] = useState('all');
    const [team, setTeam] = useState('all');

    // Mock performance data
    const performanceData = {
        overallScore: 87,
        totalTasks: 124,
        completedTasks: 87,
        inProgressTasks: 23,
        pendingTasks: 14,
        overdueTasks: 8,
        completionRate: 70.2
    };

    const teamPerformance = [
        { team: 'IT Development', members: 8, completed: 45, inProgress: 12, pending: 5, score: 92 },
        { team: 'Medical Quality', members: 6, completed: 38, inProgress: 8, pending: 3, score: 88 },
        { team: 'HR Operations', members: 5, completed: 22, inProgress: 5, pending: 2, score: 85 },
        { team: 'Finance', members: 4, completed: 19, inProgress: 3, pending: 4, score: 80 }
    ];

    const individualPerformance = [
        { name: 'Alex Thompson', team: 'IT Development', completed: 24, inProgress: 3, pending: 1, score: 95 },
        { name: 'Dr. Sarah Wilson', team: 'Medical Quality', completed: 19, inProgress: 2, pending: 1, score: 92 },
        { name: 'Maria Garcia', team: 'HR Operations', completed: 15, inProgress: 4, pending: 2, score: 88 },
        { name: 'James Miller', team: 'IT Development', completed: 14, inProgress: 1, pending: 3, score: 85 },
        { name: 'Lisa Chen', team: 'Medical Quality', completed: 12, inProgress: 3, pending: 1, score: 82 }
    ];

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Team Performance', href: route('tasks.team.performance') }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Team Performance Dashboard - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="team_performance"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                    <TrendingUp className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                        Team Performance Dashboard
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Track and analyze team productivity and performance metrics
                                    </p>
                                </div>
                            </div>
                            
                            {/* Controls */}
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
                                
                                <select 
                                    value={team}
                                    onChange={(e) => setTeam(e.target.value)}
                                    className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                                >
                                    <option value="all">All Teams</option>
                                    <option value="it-dev">IT Development</option>
                                    <option value="medical">Medical Quality</option>
                                    <option value="hr">HR Operations</option>
                                    <option value="finance">Finance</option>
                                </select>
                                
                                <button className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2">
                                    <Download className="h-4 w-4" />
                                    Export Report
                                </button>
                            </div>
                        </div>

                        {/* Key Metrics */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                        <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{performanceData.totalTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Tasks</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">All tasks in the system</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{performanceData.completedTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Completed</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{performanceData.completionRate}% completion rate</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                                        <Clock className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{performanceData.inProgressTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">In Progress</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Currently being worked on</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                        <Award className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{performanceData.overallScore}%</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Avg Performance</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Overall team performance</p>
                            </div>
                        </div>

                        {/* Performance Charts */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                            {/* Team Performance Chart */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Team Performance</h2>
                                    <BarChart3 className="h-5 w-5 text-gray-500" />
                                </div>
                                
                                <div className="h-80 flex items-center justify-center bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                                    <div className="text-center">
                                        <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                                        <p className="text-gray-600 dark:text-gray-400">Team performance visualization</p>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Task Distribution Chart */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Task Distribution</h2>
                                    <PieChart className="h-5 w-5 text-gray-500" />
                                </div>
                                
                                <div className="h-80 flex items-center justify-center bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                                    <div className="text-center">
                                        <PieChart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                                        <p className="text-gray-600 dark:text-gray-400">Task distribution visualization</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Team Performance Table */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Team Performance Details</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Performance metrics by team</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Team</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Members</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Completed</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">In Progress</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Pending</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Performance Score</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {teamPerformance.map((team, index) => (
                                                <tr key={index} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                                    <td className="py-4 px-4">
                                                        <div className="font-medium text-gray-900 dark:text-white">{team.team}</div>
                                                    </td>
                                                    <td className="py-4 px-4 text-center">
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                                            <Users className="h-3 w-3" />
                                                            {team.members}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4 text-center">
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                                            <CheckCircle className="h-3 w-3" />
                                                            {team.completed}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4 text-center">
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                                            <Clock className="h-3 w-3" />
                                                            {team.inProgress}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4 text-center">
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                                                            <AlertTriangle className="h-3 w-3" />
                                                            {team.pending}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4 text-center">
                                                        <div className="flex items-center justify-center gap-2">
                                                            <span className="text-sm font-medium text-gray-900 dark:text-white">{team.score}%</span>
                                                            <div className="w-16 bg-gray-200 rounded-full h-1.5">
                                                                <div 
                                                                    className="h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-green-500"
                                                                    style={{ width: `${team.score}%` }}
                                                                ></div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        {/* Individual Performance Table */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Individual Performance</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Performance metrics by team member</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Employee</th>
                                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Team</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Completed</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">In Progress</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Pending</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Performance Score</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {individualPerformance.map((employee, index) => (
                                                <tr key={index} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                                    <td className="py-4 px-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white text-xs font-bold">
                                                                {employee.name.charAt(0)}
                                                            </div>
                                                            <span className="font-medium text-gray-900 dark:text-white">{employee.name}</span>
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-4 text-gray-600 dark:text-gray-400">{employee.team}</td>
                                                    <td className="py-4 px-4 text-center">
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                                            <CheckCircle className="h-3 w-3" />
                                                            {employee.completed}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4 text-center">
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                                            <Clock className="h-3 w-3" />
                                                            {employee.inProgress}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4 text-center">
                                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                                                            <AlertTriangle className="h-3 w-3" />
                                                            {employee.pending}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-4 text-center">
                                                        <div className="flex items-center justify-center gap-2">
                                                            <span className="text-sm font-medium text-gray-900 dark:text-white">{employee.score}%</span>
                                                            <div className="w-16 bg-gray-200 rounded-full h-1.5">
                                                                <div 
                                                                    className="h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-green-500"
                                                                    style={{ width: `${employee.score}%` }}
                                                                ></div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
