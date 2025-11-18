import React, { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    Archive,
    FileText,
    Calendar,
    Users,
    Building,
    Search,
    Filter,
    Download,
    Trash2,
    Eye,
    CheckCircle,
    Clock,
    AlertTriangle,
    Settings,
    RefreshCw
} from 'lucide-react';

// Define TypeScript interfaces
interface ArchiveData {
    totalArchived: number;
    completedTasks: number;
    overdueTasks: number;
    archivedThisMonth: number;
    storageUsed: string;
}

interface ArchivedTask {
    id: number;
    title: string;
    description: string;
    status: string;
    priority: string;
    assignedTo: string;
    department: string;
    completedDate: string;
    archivedDate: string;
    tags: string[];
}

export default function ArchiveTasks() {
    const { myEmployee, auth, archiveData } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterPriority, setFilterPriority] = useState('all');
    const [filterDepartment, setFilterDepartment] = useState('all');
    const [selectedTasks, setSelectedTasks] = useState<Set<number>>(new Set());
    const [bulkAction, setBulkAction] = useState('');

    // Use real data from backend or fallback to mock data
    const data: ArchiveData = archiveData?.summary || {
        totalArchived: 342,
        completedTasks: 298,
        overdueTasks: 24,
        archivedThisMonth: 47,
        storageUsed: '12.4 MB'
    };

    const archivedTasks: ArchivedTask[] = archiveData?.tasks || [
        { 
            id: 1, 
            title: 'Q2 Performance Review', 
            description: 'Complete quarterly performance evaluations for all team members', 
            status: 'completed', 
            priority: 'high', 
            assignedTo: 'Alex Thompson', 
            department: 'Human Resources', 
            completedDate: '2025-06-30', 
            archivedDate: '2025-07-05',
            tags: ['Performance', 'Review']
        },
        { 
            id: 2, 
            title: 'Server Maintenance', 
            description: 'Perform routine maintenance on production servers', 
            status: 'completed', 
            priority: 'medium', 
            assignedTo: 'Maria Garcia', 
            department: 'IT', 
            completedDate: '2025-06-28', 
            archivedDate: '2025-07-03',
            tags: ['Maintenance', 'Servers']
        },
        { 
            id: 3, 
            title: 'Budget Planning', 
            description: 'Prepare annual budget proposal for next fiscal year', 
            status: 'completed', 
            priority: 'high', 
            assignedTo: 'James Miller', 
            department: 'Finance', 
            completedDate: '2025-06-25', 
            archivedDate: '2025-07-01',
            tags: ['Budget', 'Planning']
        },
        { 
            id: 4, 
            title: 'Patient Feedback Analysis', 
            description: 'Analyze patient satisfaction survey results', 
            status: 'completed', 
            priority: 'medium', 
            assignedTo: 'Dr. Sarah Wilson', 
            department: 'Medical', 
            completedDate: '2025-06-20', 
            archivedDate: '2025-06-28',
            tags: ['Patient', 'Feedback']
        },
        { 
            id: 5, 
            title: 'Training Program Update', 
            description: 'Update employee training materials for new procedures', 
            status: 'completed', 
            priority: 'low', 
            assignedTo: 'Lisa Chen', 
            department: 'Human Resources', 
            completedDate: '2025-06-18', 
            archivedDate: '2025-06-25',
            tags: ['Training', 'HR']
        }
    ];

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Tools', href: '/tasks/tools' },
        { title: 'Archive', href: '/tasks/tools/archive' }
    ];

    const toggleTaskSelection = (taskId: number) => {
        const newSelected = new Set(selectedTasks);
        if (newSelected.has(taskId)) {
            newSelected.delete(taskId);
        } else {
            newSelected.add(taskId);
        }
        setSelectedTasks(newSelected);
    };

    const selectAllTasks = () => {
        const newSelected = new Set(selectedTasks);
        archivedTasks.forEach(task => newSelected.add(task.id));
        setSelectedTasks(newSelected);
    };

    const clearAllSelection = () => {
        setSelectedTasks(new Set());
    };

    const handleBulkAction = () => {
        if (!bulkAction) return;
        
        // Handle bulk actions
        switch (bulkAction) {
            case 'restore':
                // Implement restore logic
                break;
            case 'delete':
                // Implement delete logic
                break;
            case 'export':
                // Implement export logic
                break;
        }
        
        clearAllSelection();
        setBulkAction('');
    };

    const filteredTasks = archivedTasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             task.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
        const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
        const matchesDepartment = filterDepartment === 'all' || task.department === filterDepartment;
        
        return matchesSearch && matchesStatus && matchesPriority && matchesDepartment;
    });

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Archive Tasks - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="archive"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                    <Archive className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                        Archive Tasks
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Manage and access completed and archived tasks
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Archive Overview Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                        <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.totalArchived}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Archived</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">All archived tasks</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.completedTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Completed Tasks</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Successfully finished</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                        <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.overdueTasks}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Overdue Tasks</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Completed late</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                        <Calendar className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.archivedThisMonth}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">This Month</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Archived recently</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center">
                                        <Settings className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.storageUsed}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Storage Used</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Archive data size</p>
                            </div>
                        </div>

                        {/* Search and Filters */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
                            <div className="p-6">
                                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                                    <div className="relative flex-1">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Search archived tasks..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
                                        />
                                    </div>
                                    <select 
                                        value={filterStatus}
                                        onChange={(e) => setFilterStatus(e.target.value)}
                                        className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                                    >
                                        <option value="all">All Status</option>
                                        <option value="completed">Completed</option>
                                        <option value="overdue">Overdue</option>
                                    </select>
                                    <select 
                                        value={filterPriority}
                                        onChange={(e) => setFilterPriority(e.target.value)}
                                        className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                                    >
                                        <option value="all">All Priority</option>
                                        <option value="high">High</option>
                                        <option value="medium">Medium</option>
                                        <option value="low">Low</option>
                                    </select>
                                    <select 
                                        value={filterDepartment}
                                        onChange={(e) => setFilterDepartment(e.target.value)}
                                        className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[160px]"
                                    >
                                        <option value="all">All Departments</option>
                                        <option value="IT">Information Technology</option>
                                        <option value="Medical">Medical Department</option>
                                        <option value="HR">Human Resources</option>
                                        <option value="Finance">Finance</option>
                                    </select>
                                    <button className="px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 shadow-sm flex items-center gap-2">
                                        <Filter className="h-4 w-4" />
                                        <span>Filters</span>
                                    </button>
                                </div>
                                
                                {/* Bulk Actions */}
                                {selectedTasks.size > 0 && (
                                    <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                                                {selectedTasks.size} task{selectedTasks.size !== 1 ? 's' : ''} selected
                                            </span>
                                            <button 
                                                onClick={clearAllSelection}
                                                className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                                            >
                                                Clear selection
                                            </button>
                                            <button 
                                                onClick={selectAllTasks}
                                                className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                                            >
                                                Select all
                                            </button>
                                        </div>
                                                                
                                        <div className="flex flex-wrap gap-2 items-center">
                                            <select 
                                                value={bulkAction}
                                                onChange={(e) => setBulkAction(e.target.value)}
                                                className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm min-w-[150px]"
                                            >
                                                <option value="">Choose action...</option>
                                                <option value="restore">Restore Selected</option>
                                                <option value="export">Export Selected</option>
                                                <option value="delete">Delete Selected</option>
                                            </select>
                                            <button 
                                                onClick={handleBulkAction}
                                                disabled={!bulkAction}
                                                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                Apply
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Archived Tasks List */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Archived Tasks</h2>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            {filteredTasks.length} of {archivedTasks.length} tasks
                                        </span>
                                        <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                                            <RefreshCw className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-6">
                                <div className="space-y-4">
                                    {filteredTasks.map((task) => {
                                        const isSelected = selectedTasks.has(task.id);
                                        return (
                                            <div 
                                                key={task.id} 
                                                className={`bg-gray-50 dark:bg-gray-700/30 rounded-xl border transition-all duration-200 ${
                                                    isSelected 
                                                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                                                        : 'border-gray-200 dark:border-gray-600 hover:shadow-md'
                                                }`}
                                            >
                                                <div className="p-5">
                                                    <div className="flex items-start gap-4">
                                                        <input
                                                            type="checkbox"
                                                            checked={isSelected}
                                                            onChange={() => toggleTaskSelection(task.id)}
                                                            className="mt-1 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                                                        />
                                                        
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex items-start justify-between">
                                                                <div className="flex-1 min-w-0">
                                                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                                                                        {task.title}
                                                                    </h3>
                                                                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                                                                        {task.description}
                                                                    </p>
                                                                    
                                                                    <div className="flex flex-wrap items-center gap-3 mt-3">
                                                                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                                            task.status === 'completed' 
                                                                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                                                                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                                                        }`}>
                                                                            <CheckCircle className="h-3 w-3" />
                                                                            {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                                                                        </span>
                                                                        
                                                                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                                            task.priority === 'high' 
                                                                                ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                                                                : task.priority === 'medium'
                                                                                ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
                                                                                : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                                                                        }`}>
                                                                            <AlertTriangle className="h-3 w-3" />
                                                                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                                                                        </span>
                                                                        
                                                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400">
                                                                            <Building className="h-3 w-3" />
                                                                            {task.department}
                                                                        </span>
                                                                        
                                                                        <span className="text-xs text-gray-500 dark:text-gray-400">
                                                                            Assigned to: {task.assignedTo}
                                                                        </span>
                                                                    </div>
                                                                    
                                                                    <div className="flex flex-wrap gap-2 mt-3">
                                                                        {task.tags.map((tag, index) => (
                                                                            <span key={index} className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300">
                                                                                {tag}
                                                                            </span>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                                
                                                                <div className="flex items-center gap-2 ml-4">
                                                                    <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                                                                        <Eye className="h-4 w-4" />
                                                                    </button>
                                                                    <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                                                                        <Download className="h-4 w-4" />
                                                                    </button>
                                                                    <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                                                                        <Trash2 className="h-4 w-4" />
                                                                    </button>
                                                                </div>
                                                            </div>
                                                            
                                                            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-200 dark:border-gray-600 text-sm text-gray-600 dark:text-gray-400">
                                                                <div className="flex items-center gap-2">
                                                                    <Calendar className="h-4 w-4" />
                                                                    <span>Completed: {task.completedDate}</span>
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <Archive className="h-4 w-4" />
                                                                    <span>Archived: {task.archivedDate}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                                
                                {filteredTasks.length === 0 && (
                                    <div className="text-center py-12">
                                        <Archive className="h-12 w-12 text-gray-400 mx-auto" />
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mt-4">No archived tasks found</h3>
                                        <p className="text-gray-500 dark:text-gray-400 mt-2">
                                            Try adjusting your search or filter criteria
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}