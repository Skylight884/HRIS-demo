import React, { useState } from 'react';
import { Head, usePage, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    BarChart3,
    Download,
    Filter,
    Calendar,
    User,
    Building,
    Clock,
    CheckCircle,
    AlertTriangle,
    TrendingUp,
    PieChart,
    BarChart,
    LineChart,
    Users,
    Target,
    ArrowUpRight,
    ArrowDownRight,
    FileText,
    Zap,
    CalendarDays,
    UserCheck,
    UserX,
    UserCog
} from 'lucide-react';

// Define TypeScript interfaces
interface SummaryData {
    totalTasks: number;
    completedTasks: number;
    inProgressTasks: number;
    pendingTasks: number;
    overdueTasks: number;
    urgentTasks: number;
    completionRate: number;
    avgCompletionTime: number;
}

interface DepartmentData {
    department: string;
    total: number;
    completed: number;
    inProgress: number;
    pending: number;
    completionRate: number;
}

interface EmployeeData {
    name: string;
    completed: number;
    inProgress: number;
    pending: number;
    overdue?: number;
    total?: number;
    completionRate: number;
}

interface TrendData {
    month: string;
    created: number;
    completed: number;
    completionRate: number;
}

interface DistributionData {
    urgent: number;
    high: number;
    medium: number;
    low: number;
}

interface StatusData {
    completed: number;
    in_progress: number;
    pending: number;
    overdue: number;
}

export default function TaskReports() {
    const { myEmployee, auth, reportData } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [reportType, setReportType] = useState('summary');
    const [dateRange, setDateRange] = useState('month');
    const [department, setDepartment] = useState('all');

    // Use real data from backend or fallback to mock data
    const summaryData: SummaryData = reportData?.summary || {
        totalTasks: 124,
        completedTasks: 87,
        inProgressTasks: 23,
        pendingTasks: 14,
        overdueTasks: 8,
        urgentTasks: 12,
        completionRate: 70.2,
        avgCompletionTime: 4.2
    };

    const departmentData: DepartmentData[] = reportData?.departments || [
        { department: 'Information Technology', total: 45, completed: 38, inProgress: 5, pending: 2, completionRate: 84.4 },
        { department: 'Medical Department', total: 38, completed: 25, inProgress: 10, pending: 3, completionRate: 65.8 },
        { department: 'Human Resources', total: 22, completed: 18, inProgress: 3, pending: 1, completionRate: 81.8 },
        { department: 'Finance', total: 19, completed: 16, inProgress: 2, pending: 1, completionRate: 84.2 }
    ];

    const employeeData: EmployeeData[] = reportData?.topEmployees || [
        { name: 'Alex Thompson', completed: 24, inProgress: 3, pending: 1, overdue: 2, total: 30, completionRate: 80 },
        { name: 'Maria Garcia', completed: 19, inProgress: 5, pending: 2, overdue: 1, total: 27, completionRate: 70.4 },
        { name: 'Dr. Sarah Wilson', completed: 16, inProgress: 4, pending: 1, overdue: 0, total: 21, completionRate: 76.2 },
        { name: 'James Miller', completed: 14, inProgress: 2, pending: 3, overdue: 3, total: 22, completionRate: 63.6 },
        { name: 'Lisa Chen', completed: 12, inProgress: 3, pending: 1, overdue: 1, total: 17, completionRate: 70.6 }
    ];

    const trendData: TrendData[] = reportData?.trends || [
        { month: 'Apr 2025', created: 15, completed: 12, completionRate: 80 },
        { month: 'May 2025', created: 18, completed: 15, completionRate: 83.3 },
        { month: 'Jun 2025', created: 22, completed: 18, completionRate: 81.8 },
        { month: 'Jul 2025', created: 25, completed: 20, completionRate: 80 },
        { month: 'Aug 2025', created: 28, completed: 24, completionRate: 85.7 },
        { month: 'Sep 2025', created: 30, completed: 26, completionRate: 86.7 }
    ];

    const priorityData: DistributionData = reportData?.priorityDistribution || {
        urgent: 12,
        high: 25,
        medium: 45,
        low: 18
    };

    const statusData: StatusData = reportData?.statusDistribution || {
        completed: 87,
        in_progress: 23,
        pending: 14,
        overdue: 8
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Reports', href: route('tasks.reports') }
    ];

    // Calculate total for priority distribution
    const priorityTotal = priorityData.urgent + priorityData.high + priorityData.medium + priorityData.low;
    
    // Calculate total for status distribution
    const statusTotal = statusData.completed + statusData.in_progress + statusData.pending + statusData.overdue;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Task Reports - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="reports"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                <BarChart3 className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                    Task Reports & Analytics
                                </h1>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Comprehensive insights into task performance and productivity
                                </p>
                            </div>
                        </div>
                        
                        {/* Report Controls */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <select 
                                value={reportType}
                                onChange={(e) => setReportType(e.target.value)}
                                className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[180px]"
                            >
                                <option value="summary">Summary Report</option>
                                <option value="department">Department Performance</option>
                                <option value="employee">Employee Performance</option>
                                <option value="trends">Trend Analysis</option>
                                <option value="priority">Priority Distribution</option>
                                <option value="status">Status Overview</option>
                            </select>
                            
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
                            
                            <button className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2">
                                <Download className="h-4 w-4" />
                                Export
                            </button>
                        </div>
                    </div>

                    {/* Summary Report */}
                    {reportType === 'summary' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                        <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{summaryData.totalTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Tasks</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">All tasks in the system</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{summaryData.completedTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Completed</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{summaryData.completionRate}% completion rate</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                                        <Clock className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{summaryData.inProgressTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">In Progress</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Currently being worked on</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                        <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{summaryData.overdueTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Overdue</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Tasks past due date</p>
                            </div>
                            
                            {/* Additional Summary Cards */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                                        <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{summaryData.urgentTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Urgent Tasks</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Requiring immediate attention</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                        <Clock className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{summaryData.avgCompletionTime}d</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Avg. Completion Time</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Average time to complete tasks</p>
                            </div>
                            
                            {/* Monthly Reports Card */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 md:col-span-2">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                                        <FileText className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                                    </div>
                                    <Link 
                                        href={route('tasks.reports.index')}
                                        className="px-3 py-1 bg-gradient-to-r from-blue-600 to-green-600 text-white text-xs rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                                    >
                                        Manage Reports
                                    </Link>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Monthly Reports</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                                    Submit and track your monthly task reports
                                </p>
                                <Link 
                                    href={route('tasks.reports.index')}
                                    className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                                >
                                    View Reports
                                    <ArrowUpRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    )}

                    {/* Department Performance Report */}
                    {reportType === 'department' && (
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Department Performance</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Task completion rates by department</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="space-y-6">
                                    {departmentData.map((dept: DepartmentData, index: number) => {
                                        return (
                                            <div key={index}>
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-8 w-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                            <Building className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                                        </div>
                                                        <span className="font-medium text-gray-900 dark:text-white">{dept.department}</span>
                                                    </div>
                                                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{dept.completionRate}%</span>
                                                </div>
                                                
                                                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                                                    <div 
                                                        className={`h-2 rounded-full ${dept.completionRate >= 80 ? 'bg-green-500' : dept.completionRate >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                                        style={{ width: `${dept.completionRate}%` }}
                                                    ></div>
                                                </div>
                                                
                                                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                                                    <span>{dept.completed} completed</span>
                                                    <span>{dept.inProgress} in progress</span>
                                                    <span>{dept.pending} pending</span>
                                                    <span className="font-medium">{dept.total} total</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Employee Performance Report */}
                    {reportType === 'employee' && (
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Employee Performance</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Individual task completion statistics</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Employee</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Completed</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">In Progress</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Pending</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Overdue</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Completion Rate</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {employeeData.map((emp: EmployeeData, index: number) => {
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
                                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                                                <CheckCircle className="h-3 w-3" />
                                                                {emp.completed}
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-4 text-center">
                                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                                                <Clock className="h-3 w-3" />
                                                                {emp.inProgress}
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-4 text-center">
                                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                                                                <AlertTriangle className="h-3 w-3" />
                                                                {emp.pending}
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-4 text-center">
                                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                                                                <AlertTriangle className="h-3 w-3" />
                                                                {emp.overdue || 0}
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-4 text-center">
                                                            <div className="flex items-center justify-center gap-2">
                                                                <span className="text-sm font-medium text-gray-900 dark:text-white">{emp.completionRate}%</span>
                                                                <div className="w-16 bg-gray-200 rounded-full h-1.5">
                                                                    <div 
                                                                        className={`h-1.5 rounded-full ${emp.completionRate >= 80 ? 'bg-green-500' : emp.completionRate >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                                                        style={{ width: `${emp.completionRate}%` }}
                                                                    ></div>
                                                                </div>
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
                    )}

                    {/* Trend Analysis Report */}
                    {reportType === 'trends' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Task Completion Trends</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Monthly task completion over time</p>
                                </div>
                                <div className="p-6">
                                    <div className="h-64 flex items-center justify-center">
                                        <div className="w-full">
                                            {/* Trend chart visualization */}
                                            <div className="flex items-end justify-between h-48 gap-2 mb-4">
                                                {trendData.map((data, index) => (
                                                    <div key={index} className="flex flex-col items-center flex-1">
                                                        <div className="flex items-end justify-center w-full h-40 gap-1">
                                                            {/* Created tasks bar */}
                                                            <div 
                                                                className="w-3/5 bg-blue-500 rounded-t hover:bg-blue-600 transition-colors"
                                                                style={{ height: `${(data.created / 30) * 100}%` }}
                                                                title={`Created: ${data.created}`}
                                                            ></div>
                                                            {/* Completed tasks bar */}
                                                            <div 
                                                                className="w-3/5 bg-green-500 rounded-t hover:bg-green-600 transition-colors"
                                                                style={{ height: `${(data.completed / 30) * 100}%` }}
                                                                title={`Completed: ${data.completed}`}
                                                            ></div>
                                                        </div>
                                                        <span className="text-xs text-gray-600 dark:text-gray-400 mt-2 text-center">
                                                            {data.month}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="flex justify-center gap-4 mt-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                                                    <span className="text-xs text-gray-600 dark:text-gray-400">Created</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                                                    <span className="text-xs text-gray-600 dark:text-gray-400">Completed</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Completion Rate Trend</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Monthly completion rate percentage</p>
                                </div>
                                <div className="p-6">
                                    <div className="h-64 flex items-center justify-center">
                                        <div className="w-full">
                                            {/* Line chart visualization */}
                                            <div className="relative h-48">
                                                <div className="absolute bottom-0 left-0 right-0 top-0 flex flex-col justify-between">
                                                    {[100, 80, 60, 40, 20, 0].map((value) => (
                                                        <div key={value} className="flex items-center">
                                                            <span className="text-xs text-gray-500 w-8">{value}%</span>
                                                            <div className="flex-1 border-t border-gray-200 dark:border-gray-700"></div>
                                                        </div>
                                                    ))}
                                                </div>
                                                
                                                <div className="absolute bottom-0 left-8 right-0 top-0 flex items-end">
                                                    <div className="flex items-end justify-between w-full h-40 gap-1">
                                                        {trendData.map((data, index) => (
                                                            <div key={index} className="flex flex-col items-center flex-1">
                                                                <div 
                                                                    className="w-2 bg-gradient-to-t from-green-500 to-blue-500 rounded-t hover:from-green-600 hover:to-blue-600 transition-all"
                                                                    style={{ height: `${data.completionRate}%` }}
                                                                    title={`${data.completionRate}%`}
                                                                ></div>
                                                                <span className="text-xs text-gray-600 dark:text-gray-400 mt-2 transform -rotate-45 origin-left">
                                                                    {data.month.split(' ')[0]}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Priority Distribution Report */}
                    {reportType === 'priority' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Task Priority Distribution</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Distribution of tasks by priority level</p>
                                </div>
                                <div className="p-6">
                                    <div className="h-64 flex items-center justify-center">
                                        <div className="w-full">
                                            {/* Priority distribution chart */}
                                            <div className="flex items-end justify-between h-48 gap-2 mb-4">
                                                {Object.entries(priorityData).map(([priority, count], index) => {
                                                    const percentage = priorityTotal > 0 ? (count / priorityTotal) * 100 : 0;
                                                    let colorClass = '';
                                                    switch (priority) {
                                                        case 'urgent':
                                                            colorClass = 'bg-red-500 hover:bg-red-600';
                                                            break;
                                                        case 'high':
                                                            colorClass = 'bg-orange-500 hover:bg-orange-600';
                                                            break;
                                                        case 'medium':
                                                            colorClass = 'bg-blue-500 hover:bg-blue-600';
                                                            break;
                                                        case 'low':
                                                            colorClass = 'bg-gray-500 hover:bg-gray-600';
                                                            break;
                                                        default:
                                                            colorClass = 'bg-gray-500 hover:bg-gray-600';
                                                    }
                                                    
                                                    return (
                                                        <div key={priority} className="flex flex-col items-center flex-1">
                                                            <div className="flex flex-col items-center w-full">
                                                                <div 
                                                                    className={`w-3/4 rounded-t ${colorClass} transition-colors`}
                                                                    style={{ height: `${percentage}%` }}
                                                                    title={`${priority}: ${count} tasks`}
                                                                ></div>
                                                                <span className="text-xs text-gray-600 dark:text-gray-400 mt-2 capitalize">
                                                                    {priority}
                                                                </span>
                                                                <span className="text-xs font-medium text-gray-900 dark:text-white">
                                                                    {count}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Priority Insights</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Analysis of priority distribution</p>
                                </div>
                                <div className="p-6">
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                                    <Zap className="h-5 w-5 text-red-600 dark:text-red-400" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900 dark:text-white">Urgent Tasks</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Requires immediate attention</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                                {priorityData.urgent}
                                            </span>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                                                    <AlertTriangle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900 dark:text-white">High Priority</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Important tasks</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                                {priorityData.high}
                                            </span>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                    <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900 dark:text-white">Medium Priority</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Standard tasks</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                                {priorityData.medium}
                                            </span>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-gray-100 dark:bg-gray-600 flex items-center justify-center">
                                                    <FileText className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900 dark:text-white">Low Priority</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Routine tasks</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                                {priorityData.low}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Status Overview Report */}
                    {reportType === 'status' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Task Status Overview</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Current status of all tasks</p>
                                </div>
                                <div className="p-6">
                                    <div className="h-64 flex items-center justify-center">
                                        <div className="w-full">
                                            {/* Status distribution chart */}
                                            <div className="flex items-end justify-between h-48 gap-2 mb-4">
                                                {Object.entries(statusData).map(([status, count], index) => {
                                                    const percentage = statusTotal > 0 ? (count / statusTotal) * 100 : 0;
                                                    let colorClass = '';
                                                    switch (status) {
                                                        case 'completed':
                                                            colorClass = 'bg-green-500 hover:bg-green-600';
                                                            break;
                                                        case 'in_progress':
                                                            colorClass = 'bg-blue-500 hover:bg-blue-600';
                                                            break;
                                                        case 'pending':
                                                            colorClass = 'bg-yellow-500 hover:bg-yellow-600';
                                                            break;
                                                        case 'overdue':
                                                            colorClass = 'bg-red-500 hover:bg-red-600';
                                                            break;
                                                        default:
                                                            colorClass = 'bg-gray-500 hover:bg-gray-600';
                                                    }
                                                    
                                                    return (
                                                        <div key={status} className="flex flex-col items-center flex-1">
                                                            <div className="flex flex-col items-center w-full">
                                                                <div 
                                                                    className={`w-3/4 rounded-t ${colorClass} transition-colors`}
                                                                    style={{ height: `${percentage}%` }}
                                                                    title={`${status.replace('_', ' ')}: ${count} tasks`}
                                                                ></div>
                                                                <span className="text-xs text-gray-600 dark:text-gray-400 mt-2 capitalize">
                                                                    {status.replace('_', ' ')}
                                                                </span>
                                                                <span className="text-xs font-medium text-gray-900 dark:text-white">
                                                                    {count}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Status Insights</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Analysis of task status distribution</p>
                                </div>
                                <div className="p-6">
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900 dark:text-white">Completed</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Tasks finished successfully</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                                {statusData.completed}
                                            </span>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                    <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900 dark:text-white">In Progress</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Tasks currently being worked on</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                                {statusData.in_progress}
                                            </span>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                                                    <CalendarDays className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900 dark:text-white">Pending</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Tasks awaiting action</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                                {statusData.pending}
                                            </span>
                                        </div>
                                        
                                        <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                                    <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                                                </div>
                                                <div>
                                                    <h3 className="font-medium text-gray-900 dark:text-white">Overdue</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Tasks past due date</p>
                                                </div>
                                            </div>
                                            <span className="text-xl font-bold text-gray-900 dark:text-white">
                                                {statusData.overdue}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}