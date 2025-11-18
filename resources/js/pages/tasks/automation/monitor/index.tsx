import React from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ChevronLeft, Play, Pause, AlertCircle } from 'lucide-react';

export default function MonitorPerformance() {
    const { myEmployee, auth } = usePage().props as any;

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Automation', href: '/tasks/automation' },
        { title: 'Monitor Performance', href: '/tasks/automation/monitor' },
    ];

    // Mock data for charts
    const performanceData = [
        { date: '2025-10-15', runs: 12, success: 10, failed: 2 },
        { date: '2025-10-16', runs: 15, success: 14, failed: 1 },
        { date: '2025-10-17', runs: 18, success: 16, failed: 2 },
        { date: '2025-10-18', runs: 14, success: 12, failed: 2 },
        { date: '2025-10-19', runs: 16, success: 15, failed: 1 },
        { date: '2025-10-20', runs: 20, success: 18, failed: 2 },
        { date: '2025-10-21', runs: 17, success: 16, failed: 1 },
        { date: '2025-10-22', runs: 19, success: 17, failed: 2 },
    ];

    const successRateData = [
        { name: 'Success', value: 89 },
        { name: 'Failed', value: 11 },
    ];

    const COLORS = ['#10B981', '#EF4444'];

    // Mock data for recent runs table
    const recentRuns = [
        { id: 1, name: 'Daily Report Generation', date: '2025-10-22 09:00:00', status: 'Success', duration: '2m 15s' },
        { id: 2, name: 'Weekly Task Summary', date: '2025-10-21 09:00:00', status: 'Success', duration: '5m 30s' },
        { id: 3, name: 'Monthly Performance Review', date: '2025-10-20 09:00:00', status: 'Failed', duration: '1m 45s' },
        { id: 4, name: 'New Employee Onboarding', date: '2025-10-20 14:30:00', status: 'Error', duration: '0m 30s' },
        { id: 5, name: 'Department Budget Check', date: '2025-10-22 08:00:00', status: 'Success', duration: '1m 20s' },
        { id: 6, name: 'Backup System', date: '2025-10-21 23:00:00', status: 'Success', duration: '12m 45s' },
        { id: 7, name: 'Security Scan', date: '2025-10-22 02:00:00', status: 'Success', duration: '8m 15s' },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Success': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
            case 'Failed': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
            case 'Error': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Success': return <Play className="h-4 w-4" />;
            case 'Failed': return <AlertCircle className="h-4 w-4" />;
            case 'Error': return <AlertCircle className="h-4 w-4" />;
            default: return null;
        }
    };

    // Calculate metrics
    const totalRuns = performanceData.reduce((sum, day) => sum + day.runs, 0);
    const successRate = Math.round((performanceData.reduce((sum, day) => sum + day.success, 0) / totalRuns) * 100);
    const avgCompletionTime = '4m 30s'; // Mock value

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Monitor Automation Performance - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="automation"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                        Monitor Automation Performance
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Track automation effectiveness and metrics
                                    </p>
                                </div>
                            </div>
                            
                            <button 
                                onClick={() => router.visit('/tasks/automation')}
                                className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                                <ChevronLeft className="h-4 w-4" />
                                Back to Automation
                            </button>
                        </div>

                        {/* Metrics Summary */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Total Runs</h3>
                                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalRuns}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">In the last 8 days</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Success Rate</h3>
                                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{successRate}%</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Of all automation runs</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Avg. Completion Time</h3>
                                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{avgCompletionTime}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Per automation run</p>
                            </div>
                        </div>

                        {/* Charts */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                            {/* Runs Chart */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Automation Runs</h3>
                                <div className="h-80">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={performanceData}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="date" />
                                            <YAxis />
                                            <Tooltip />
                                            <Legend />
                                            <Bar dataKey="runs" name="Total Runs" fill="#3B82F6" />
                                            <Bar dataKey="success" name="Successful" fill="#10B981" />
                                            <Bar dataKey="failed" name="Failed" fill="#EF4444" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Success Rate Chart */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Success Rate</h3>
                                <div className="h-80">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={successRateData}
                                                cx="50%"
                                                cy="50%"
                                                labelLine={false}
                                                outerRadius={80}
                                                fill="#8884d8"
                                                dataKey="value"
                                                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                            >
                                                {successRateData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>

                        {/* Recent Runs Table */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-8">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Recent Automation Runs</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th scope="col" className="px-6 py-3">Automation Name</th>
                                            <th scope="col" className="px-6 py-3">Date</th>
                                            <th scope="col" className="px-6 py-3">Status</th>
                                            <th scope="col" className="px-6 py-3">Duration</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentRuns.map((run) => (
                                            <tr 
                                                key={run.id} 
                                                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                                            >
                                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                    {run.name}
                                                </td>
                                                <td className="px-6 py-4">
                                                    {run.date}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(run.status)}`}>
                                                        {getStatusIcon(run.status)}
                                                        {run.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {run.duration}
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
        </AppLayout>
    );
}