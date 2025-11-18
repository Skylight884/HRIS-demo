import React, { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    TrendingUp,
    Calendar,
    User,
    Building,
    Clock,
    CheckCircle,
    AlertTriangle,
    Target,
    BarChart3,
    Users,
    ArrowUpRight,
    ArrowDownRight,
    Zap,
    CalendarDays,
    UserCheck,
    UserX,
    UserCog
} from 'lucide-react';

// Define TypeScript interfaces
interface PerformanceData {
    overallPerformance: number;
    tasksCompleted: number;
    onTimeCompletion: number;
    avgCompletionTime: number;
    productivityTrend: number;
}

interface DepartmentPerformance {
    department: string;
    performance: number;
    tasksCompleted: number;
    onTimeRate: number;
    productivityChange: number;
}

interface EmployeePerformance {
    name: string;
    performance: number;
    tasksCompleted: number;
    onTimeRate: number;
    productivityChange: number;
}

export default function PerformanceReports() {
    const { myEmployee, auth, performanceData } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [dateRange, setDateRange] = useState('month');
    const [department, setDepartment] = useState('all');

    // Use real data from backend or fallback to mock data
    const performance: PerformanceData = performanceData?.summary || {
        overallPerformance: 85.5,
        tasksCompleted: 127,
        onTimeCompletion: 78.2,
        avgCompletionTime: 3.8,
        productivityTrend: 12.4
    };

    const departmentPerformance: DepartmentPerformance[] = performanceData?.departments || [
        { department: 'Information Technology', performance: 92.3, tasksCompleted: 45, onTimeRate: 88.5, productivityChange: 8.2 },
        { department: 'Medical Department', performance: 87.6, tasksCompleted: 38, onTimeRate: 82.1, productivityChange: 5.7 },
        { department: 'Human Resources', performance: 84.2, tasksCompleted: 22, onTimeRate: 79.8, productivityChange: 3.1 },
        { department: 'Finance', performance: 78.9, tasksCompleted: 19, onTimeRate: 75.3, productivityChange: -2.4 }
    ];

    const employeePerformance: EmployeePerformance[] = performanceData?.employees || [
        { name: 'Alex Thompson', performance: 94.2, tasksCompleted: 28, onTimeRate: 92.5, productivityChange: 15.3 },
        { name: 'Maria Garcia', performance: 89.7, tasksCompleted: 24, onTimeRate: 87.2, productivityChange: 8.9 },
        { name: 'Dr. Sarah Wilson', performance: 86.3, tasksCompleted: 21, onTimeRate: 83.7, productivityChange: 6.2 },
        { name: 'James Miller', performance: 82.1, tasksCompleted: 18, onTimeRate: 78.9, productivityChange: 2.7 },
        { name: 'Lisa Chen', performance: 79.8, tasksCompleted: 16, onTimeRate: 76.4, productivityChange: -1.2 }
    ];

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Reports', href: '/tasks/reports' },
        { title: 'Performance', href: '/tasks/reports/performance' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Performance Reports - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="performance"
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
                                        Performance Reports
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Detailed analysis of task performance and productivity metrics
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

                        {/* Performance Overview Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                        <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{performance.overallPerformance}%</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Overall Performance</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Company-wide performance score</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{performance.tasksCompleted}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Tasks Completed</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Total tasks finished in period</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                                        <Clock className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{performance.onTimeCompletion}%</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">On-Time Completion</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Tasks completed on schedule</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                        <Calendar className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{performance.avgCompletionTime}d</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Avg. Completion Time</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Average time to complete tasks</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center">
                                        <TrendingUp className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <span className="text-2xl font-bold text-gray-900 dark:text-white">{Math.abs(performance.productivityTrend)}%</span>
                                        {performance.productivityTrend >= 0 ? (
                                            <ArrowUpRight className="h-4 w-4 text-green-500" />
                                        ) : (
                                            <ArrowDownRight className="h-4 w-4 text-red-500" />
                                        )}
                                    </div>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Productivity Trend</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Change from previous period</p>
                            </div>
                        </div>

                        {/* Department Performance Report */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Department Performance</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Performance metrics by department</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="space-y-6">
                                    {departmentPerformance.map((dept: DepartmentPerformance, index: number) => {
                                        return (
                                            <div key={index}>
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-8 w-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                            <Building className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                                        </div>
                                                        <span className="font-medium text-gray-900 dark:text-white">{dept.department}</span>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{dept.performance}%</span>
                                                        <div className="flex items-center gap-1">
                                                            <span className="text-sm font-medium text-gray-900 dark:text-white">{Math.abs(dept.productivityChange)}%</span>
                                                            {dept.productivityChange >= 0 ? (
                                                                <ArrowUpRight className="h-3 w-3 text-green-500" />
                                                            ) : (
                                                                <ArrowDownRight className="h-3 w-3 text-red-500" />
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                                                    <div 
                                                        className={`h-2 rounded-full ${dept.performance >= 90 ? 'bg-green-500' : dept.performance >= 75 ? 'bg-blue-500' : 'bg-orange-500'}`}
                                                        style={{ width: `${dept.performance}%` }}
                                                    ></div>
                                                </div>
                                                
                                                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                                                    <span>{dept.tasksCompleted} tasks</span>
                                                    <span>{dept.onTimeRate}% on-time</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Employee Performance Report */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Employee Performance</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Individual performance rankings</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Employee</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Performance</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Tasks Completed</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">On-Time Rate</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Trend</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {employeePerformance.map((emp: EmployeePerformance, index: number) => {
                                                return (
                                                    <tr key={index} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                                        <td className="py-4 px-4">
                                                            <div className="flex items-center gap-3">
                                                                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white text-xs font-bold">
                                                                    {emp.name.charAt(0)}
                                                                </div>
                                                                <span className="font-medium text-gray-900 dark:text-white">{emp.name}</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-4 px-4 text-center">
                                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                                                {emp.performance}%
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-4 text-center text-sm text-gray-900 dark:text-white">
                                                            {emp.tasksCompleted}
                                                        </td>
                                                        <td className="py-4 px-4 text-center">
                                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                                                {emp.onTimeRate}%
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-4 text-center">
                                                            <div className="flex items-center justify-center gap-1">
                                                                <span className="text-sm font-medium text-gray-900 dark:text-white">{Math.abs(emp.productivityChange)}%</span>
                                                                {emp.productivityChange >= 0 ? (
                                                                    <ArrowUpRight className="h-4 w-4 text-green-500" />
                                                                ) : (
                                                                    <ArrowDownRight className="h-4 w-4 text-red-500" />
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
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