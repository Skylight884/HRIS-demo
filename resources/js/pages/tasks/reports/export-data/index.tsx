import React, { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    Download,
    FileText,
    Database,
    BarChart3,
    PieChart,
    LineChart,
    Calendar,
    Users,
    Building,
    Filter,
    Settings,
    Share2,
    Mail,
    Copy,
    CheckCircle
} from 'lucide-react';

// Define TypeScript interfaces
interface ExportData {
    totalTasks: number;
    completedTasks: number;
    inProgressTasks: number;
    pendingTasks: number;
    overdueTasks: number;
    urgentTasks: number;
}

interface ExportFormat {
    id: string;
    name: string;
    description: string;
    icon: any;
    fileExtension: string;
}

interface ExportHistory {
    id: number;
    fileName: string;
    date: string;
    format: string;
    size: string;
    status: string;
}

export default function ExportDataReports() {
    const { myEmployee, auth, exportData } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [dateRange, setDateRange] = useState('month');
    const [department, setDepartment] = useState('all');
    const [exportFormat, setExportFormat] = useState('csv');
    const [includeAttachments, setIncludeAttachments] = useState(false);
    const [exportStatus, setExportStatus] = useState<'idle' | 'processing' | 'completed' | 'error'>('idle');

    // Use real data from backend or fallback to mock data
    const data: ExportData = exportData?.summary || {
        totalTasks: 156,
        completedTasks: 112,
        inProgressTasks: 28,
        pendingTasks: 16,
        overdueTasks: 9,
        urgentTasks: 14
    };

    const exportFormats: ExportFormat[] = [
        { id: 'csv', name: 'CSV', description: 'Comma-separated values', icon: FileText, fileExtension: '.csv' },
        { id: 'xlsx', name: 'Excel', description: 'Microsoft Excel format', icon: Database, fileExtension: '.xlsx' },
        { id: 'pdf', name: 'PDF', description: 'Portable Document Format', icon: FileText, fileExtension: '.pdf' },
        { id: 'json', name: 'JSON', description: 'JavaScript Object Notation', icon: Database, fileExtension: '.json' }
    ];

    const exportHistory: ExportHistory[] = exportData?.history || [
        { id: 1, fileName: 'tasks-report-2025-09.csv', date: '2025-09-30', format: 'CSV', size: '2.4 MB', status: 'Completed' },
        { id: 2, fileName: 'tasks-performance-2025-Q3.xlsx', date: '2025-09-28', format: 'Excel', size: '5.1 MB', status: 'Completed' },
        { id: 3, fileName: 'employee-tasks-2025-09.pdf', date: '2025-09-25', format: 'PDF', size: '3.7 MB', status: 'Completed' },
        { id: 4, fileName: 'department-stats-2025-09.json', date: '2025-09-20', format: 'JSON', size: '1.2 MB', status: 'Completed' },
        { id: 5, fileName: 'urgent-tasks-2025-09.csv', date: '2025-09-15', format: 'CSV', size: '0.8 MB', status: 'Completed' }
    ];

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Reports', href: '/tasks/reports' },
        { title: 'Export Data', href: '/tasks/reports/export-data' }
    ];

    const handleExport = () => {
        setExportStatus('processing');
        // Simulate export process
        setTimeout(() => {
            setExportStatus('completed');
            // Reset status after 3 seconds
            setTimeout(() => setExportStatus('idle'), 3000);
        }, 2000);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Export Data - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="export"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                    <Download className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                        Export Data
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Download task reports and analytics in various formats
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

                        {/* Data Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                        <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.totalTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Tasks</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">All tasks in period</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.completedTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Completed</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Finished tasks</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center">
                                        <BarChart3 className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.inProgressTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">In Progress</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Active tasks</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                                        <Calendar className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.pendingTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Pending</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Awaiting action</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                        <FileText className="h-5 w-5 text-red-600 dark:text-red-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.overdueTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Overdue</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Past due date</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                        <FileText className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.urgentTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Urgent</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">High priority tasks</p>
                            </div>
                        </div>

                        {/* Export Configuration */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Export Configuration</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Select data and format for export</p>
                                </div>
                                
                                <div className="p-6">
                                    <div className="mb-6">
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Select Data to Export</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                                                <input 
                                                    type="checkbox" 
                                                    id="allTasks" 
                                                    className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                                                    defaultChecked
                                                />
                                                <label htmlFor="allTasks" className="text-gray-900 dark:text-white">All Tasks</label>
                                            </div>
                                            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                                                <input 
                                                    type="checkbox" 
                                                    id="completed" 
                                                    className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                                                    defaultChecked
                                                />
                                                <label htmlFor="completed" className="text-gray-900 dark:text-white">Completed Tasks</label>
                                            </div>
                                            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                                                <input 
                                                    type="checkbox" 
                                                    id="inProgress" 
                                                    className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                                                />
                                                <label htmlFor="inProgress" className="text-gray-900 dark:text-white">In Progress Tasks</label>
                                            </div>
                                            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                                                <input 
                                                    type="checkbox" 
                                                    id="overdue" 
                                                    className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                                                />
                                                <label htmlFor="overdue" className="text-gray-900 dark:text-white">Overdue Tasks</label>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="mb-6">
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Export Format</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {exportFormats.map((format) => {
                                                const IconComponent = format.icon;
                                                return (
                                                    <div 
                                                        key={format.id}
                                                        onClick={() => setExportFormat(format.id)}
                                                        className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                                                            exportFormat === format.id 
                                                                ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg' 
                                                                : 'bg-gray-50 dark:bg-gray-700/30 hover:bg-gray-100 dark:hover:bg-gray-700'
                                                        }`}
                                                    >
                                                        <IconComponent className={`h-5 w-5 ${exportFormat === format.id ? 'text-white' : 'text-gray-500 dark:text-gray-400'}`} />
                                                        <div>
                                                            <div className="font-medium">{format.name}</div>
                                                            <div className={`text-sm ${exportFormat === format.id ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'}`}>
                                                                {format.description}
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <input 
                                                type="checkbox" 
                                                id="attachments" 
                                                checked={includeAttachments}
                                                onChange={(e) => setIncludeAttachments(e.target.checked)}
                                                className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                                            />
                                            <label htmlFor="attachments" className="text-gray-900 dark:text-white">Include Attachments</label>
                                        </div>
                                        
                                        <button
                                            onClick={handleExport}
                                            disabled={exportStatus === 'processing'}
                                            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                        >
                                            {exportStatus === 'processing' ? (
                                                <>
                                                    <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                                                    Processing...
                                                </>
                                            ) : (
                                                <>
                                                    <Download className="h-4 w-4" />
                                                    Export Data
                                                </>
                                            )}
                                        </button>
                                    </div>
                                    
                                    {exportStatus === 'completed' && (
                                        <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                                <span className="text-green-800 dark:text-green-200">Export completed successfully!</span>
                                            </div>
                                            <button className="text-green-700 dark:text-green-300 hover:underline flex items-center gap-1">
                                                <Download className="h-4 w-4" />
                                                Download
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Export History */}
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Export History</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Recently exported files</p>
                                </div>
                                
                                <div className="p-6">
                                    <div className="space-y-4">
                                        {exportHistory.map((history) => {
                                            return (
                                                <div key={history.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl hover:shadow-md transition-all duration-200">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                            <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                                        </div>
                                                        <div>
                                                            <h3 className="font-medium text-gray-900 dark:text-white text-sm">{history.fileName}</h3>
                                                            <div className="flex items-center gap-2 mt-1">
                                                                <span className="text-xs text-gray-500 dark:text-gray-400">{history.date}</span>
                                                                <span className="text-xs text-gray-500 dark:text-gray-400">•</span>
                                                                <span className="text-xs text-gray-500 dark:text-gray-400">{history.size}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                                            {history.format}
                                                        </span>
                                                        <button className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                                                            <Download className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Export Templates */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Export Templates</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Predefined export templates for common reports</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                    <div className="p-5 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-100 dark:border-blue-800 hover:shadow-lg transition-all duration-200 cursor-pointer">
                                        <div className="h-10 w-10 rounded-lg bg-blue-500 flex items-center justify-center mb-4">
                                            <BarChart3 className="h-5 w-5 text-white" />
                                        </div>
                                        <h3 className="font-medium text-gray-900 dark:text-white mb-2">Performance Report</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Task completion and performance metrics</p>
                                        <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
                                            Export
                                            <Download className="h-3 w-3" />
                                        </button>
                                    </div>
                                    
                                    <div className="p-5 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-100 dark:border-green-800 hover:shadow-lg transition-all duration-200 cursor-pointer">
                                        <div className="h-10 w-10 rounded-lg bg-green-500 flex items-center justify-center mb-4">
                                            <Users className="h-5 w-5 text-white" />
                                        </div>
                                        <h3 className="font-medium text-gray-900 dark:text-white mb-2">Employee Summary</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Individual and team task summaries</p>
                                        <button className="text-sm text-green-600 dark:text-green-400 hover:underline flex items-center gap-1">
                                            Export
                                            <Download className="h-3 w-3" />
                                        </button>
                                    </div>
                                    
                                    <div className="p-5 bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-purple-900/20 dark:to-fuchsia-900/20 rounded-xl border border-purple-100 dark:border-purple-800 hover:shadow-lg transition-all duration-200 cursor-pointer">
                                        <div className="h-10 w-10 rounded-lg bg-purple-500 flex items-center justify-center mb-4">
                                            <Building className="h-5 w-5 text-white" />
                                        </div>
                                        <h3 className="font-medium text-gray-900 dark:text-white mb-2">Department Report</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Department-wise task distribution</p>
                                        <button className="text-sm text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1">
                                            Export
                                            <Download className="h-3 w-3" />
                                        </button>
                                    </div>
                                    
                                    <div className="p-5 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl border border-orange-100 dark:border-orange-800 hover:shadow-lg transition-all duration-200 cursor-pointer">
                                        <div className="h-10 w-10 rounded-lg bg-orange-500 flex items-center justify-center mb-4">
                                            <Calendar className="h-5 w-5 text-white" />
                                        </div>
                                        <h3 className="font-medium text-gray-900 dark:text-white mb-2">Timeline Report</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Task scheduling and deadline tracking</p>
                                        <button className="text-sm text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1">
                                            Export
                                            <Download className="h-3 w-3" />
                                        </button>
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