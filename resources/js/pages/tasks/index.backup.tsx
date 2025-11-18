import React, { useState, useEffect } from 'react';
import { Head, usePage, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    CheckSquare2, 
    Calendar, 
    Plus, 
    Eye,
    Edit,
    Trash2,
    Clock,
    AlertTriangle,
    Users,
    Building,
    Search,
    Filter,
    Download,
    Bell,
    Flag,
    User,
    ChevronDown,
    ChevronRight,
    Star,
    MessageSquare,
    PaperclipIcon as Paperclip,
    Zap,
    Target,
    TrendingUp,
    CheckCircle,
    XCircle,
    RefreshCw,
    Settings,
    Archive,
    FileText,
    BarChart3,
    History,
    BookOpen,
    UserCheck,
    UserPlus,
    Award,
    Upload,
    Database,
    Shield,
    Bookmark,
    Activity,
    Layers,
    Workflow,
    Share2,
    Menu,
    X,
    BellRing
} from 'lucide-react';

interface Task {
    id: number;
    title: string;
    description: string;
    status: string;
    priority: string;
    assigned_by_id: number;
    assigned_to_id: number;
    department: string;
    due_date: string;
    start_date: string;
    completed_at: string | null;
    progress: number;
    tags: string[];
    notes: string;
    created_at: string;
    updated_at: string;
    assignedBy: {
        id: number;
        name: string;
    };
    assignedTo: {
        id: number;
        name: string;
    };
}

interface TaskCounts {
    my_tasks: number;
    assigned_by_me: number;
    department_tasks: number;
    all_tasks: number;
    urgent: number;
    overdue: number;
}

interface PageProps {
    tasks: {
        data: Task[];
        links: any[];
        meta: any;
    };
    myEmployee: any;
    auth: any;
    filters: {
        status: string;
        priority: string;
        search: string;
        department: string;
        assigned_to: string;
        assigned_by: string;
        overdue: string;
        due_soon: string;
    };
    filterOptions: {
        departments: string[];
        employees: {
            id: number;
            name: string;
        }[];
    };
    view?: string; // Add view parameter
    taskCounts?: TaskCounts; // Add task counts
}

export default function TaskIndex() {
    const { tasks, myEmployee, auth, filters, filterOptions, view, taskCounts } = usePage().props as unknown as PageProps;
    const userRole = auth?.user?.role;
    const isDirector = userRole === 'director';
    const isManager = ['manager', 'admin', 'hr', 'director'].includes(userRole);

    // Debug logging
    console.log('TaskCounts:', taskCounts);
    console.log('View:', view);
    console.log('Tasks data length:', tasks.data.length);

    // Set active tab based on view parameter
    const getDefaultActiveTab = () => {
        switch (view) {
            case 'assigned_tasks': return 'assigned_by_me';
            case 'department_tasks': return 'my_department';
            case 'all_tasks': return 'all_tasks';
            case 'my_tasks':
            default: return 'assigned_to_me';
        }
    };

    const [filterStatus, setFilterStatus] = useState(filters.status || 'all');
    const [filterPriority, setFilterPriority] = useState(filters.priority || 'all');
    const [searchQuery, setSearchQuery] = useState(filters.search || '');
    const [filterDepartment, setFilterDepartment] = useState(filters.department || 'all');
    const [filterAssignedTo, setFilterAssignedTo] = useState(filters.assigned_to || 'all');
    const [filterAssignedBy, setFilterAssignedBy] = useState(filters.assigned_by || 'all');
    const [filterOverdue, setFilterOverdue] = useState(filters.overdue || 'all');
    const [filterDueSoon, setFilterDueSoon] = useState(filters.due_soon || 'all');
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
    const [expandedTasks, setExpandedTasks] = useState<Set<number>>(new Set());
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [showQuickActions, setShowQuickActions] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [selectedTasks, setSelectedTasks] = useState<Set<number>>(new Set());
    const [bulkAction, setBulkAction] = useState('');
    const [activeTab, setActiveTab] = useState(getDefaultActiveTab());

    // Use task counts from backend or fallback to calculating from current tasks
    const taskStats = {
        total: taskCounts?.my_tasks ?? tasks.data.length,
        pending: tasks.data.filter(task => task.status === 'pending').length,
        inProgress: tasks.data.filter(task => task.status === 'in_progress').length,
        completed: tasks.data.filter(task => task.status === 'completed').length,
        overdue: taskCounts?.overdue ?? tasks.data.filter(task => new Date(task.due_date) < new Date()).length,
        urgent: taskCounts?.urgent ?? tasks.data.filter(task => task.priority === 'urgent').length,
    };

    // Create a separate object for navigation counts that uses backend data when available
    const navigationCounts = {
        myTasks: taskCounts?.my_tasks ?? 0,
        assignedByMe: taskCounts?.assigned_by_me ?? 0,
        departmentTasks: taskCounts?.department_tasks ?? 0,
        allTasks: taskCounts?.all_tasks ?? 0,
        urgent: taskCounts?.urgent ?? 0,
        overdue: taskCounts?.overdue ?? 0,
    };

    // Recent activities from notifications
    const recentActivities = [
        { id: 1, type: 'task_created', message: 'New task assigned to you', time: '2 mins ago', urgent: false },
        { id: 2, type: 'task_completed', message: 'Patient System Update completed', time: '1 hour ago', urgent: false },
        { id: 3, type: 'deadline_warning', message: 'Quality Report due in 2 days', time: '3 hours ago', urgent: true },
        { id: 4, type: 'note_added', message: 'New note added to database task', time: '5 hours ago', urgent: false },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
            case 'in_progress': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
            case 'pending': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
            default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'urgent': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
            case 'high': return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400';
            case 'medium': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
            default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const toggleTaskExpansion = (taskId: number) => {
        const newExpanded = new Set(expandedTasks);
        if (newExpanded.has(taskId)) {
            newExpanded.delete(taskId);
        } else {
            newExpanded.add(taskId);
        }
        setExpandedTasks(newExpanded);
    };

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
        tasks.data.forEach(task => newSelected.add(task.id));
        setSelectedTasks(newSelected);
    };

    const clearAllSelection = () => {
        setSelectedTasks(new Set());
    };

    const handleBulkAction = () => {
        if (!bulkAction) return;
        
        const selectedTaskIds = Array.from(selectedTasks);
        
        switch (bulkAction) {
            case 'mark_complete':
                // Implement mark as complete logic
                router.post('/tasks/bulk-action', {
                    action: 'mark_complete',
                    task_ids: selectedTaskIds
                }, {
                    onSuccess: () => {
                        clearAllSelection();
                        setBulkAction('');
                    }
                });
                break;
            case 'mark_progress':
                // Implement mark as in progress logic
                router.post('/tasks/bulk-action', {
                    action: 'mark_progress',
                    task_ids: selectedTaskIds
                }, {
                    onSuccess: () => {
                        clearAllSelection();
                        setBulkAction('');
                    }
                });
                break;
            case 'mark_pending':
                // Implement mark as pending logic
                router.post('/tasks/bulk-action', {
                    action: 'mark_pending',
                    task_ids: selectedTaskIds
                }, {
                    onSuccess: () => {
                        clearAllSelection();
                        setBulkAction('');
                    }
                });
                break;
            case 'delete':
                // Implement delete logic
                router.post('/tasks/bulk-action', {
                    action: 'delete',
                    task_ids: selectedTaskIds
                }, {
                    onSuccess: () => {
                        clearAllSelection();
                        setBulkAction('');
                    }
                });
                break;
            case 'set_urgent':
                // Implement set urgent logic
                router.post('/tasks/bulk-action', {
                    action: 'set_urgent',
                    task_ids: selectedTaskIds
                }, {
                    onSuccess: () => {
                        clearAllSelection();
                        setBulkAction('');
                    }
                });
                break;
            case 'set_high':
                // Implement set high priority logic
                router.post('/tasks/bulk-action', {
                    action: 'set_high',
                    task_ids: selectedTaskIds
                }, {
                    onSuccess: () => {
                        clearAllSelection();
                        setBulkAction('');
                    }
                });
                break;
            case 'export':
                // Implement export logic
                router.post('/tasks/bulk-action', {
                    action: 'export',
                    task_ids: selectedTaskIds
                }, {
                    onSuccess: () => {
                        clearAllSelection();
                        setBulkAction('');
                    }
                });
                break;
        }
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Task Management - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="flex">
                    {/* Mobile menu button */}
                    <div className="md:hidden p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                        <button 
                            onClick={(e) => { 
                                e.preventDefault(); 
                                e.stopPropagation();
                                console.log('Toggling mobile menu');
                                setMobileMenuOpen(!mobileMenuOpen); 
                            }}
                            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                        >
                            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                    
                    {/* Task Sidebar */}
                    <TaskSidebar 
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                        myEmployee={myEmployee}
                        auth={auth}
                        navigationCounts={navigationCounts}
                        sidebarCollapsed={sidebarCollapsed}
                        onSidebarToggle={setSidebarCollapsed}
                    />
                            <div className={`flex items-center gap-3 mb-4 ${sidebarCollapsed ? 'justify-center' : ''}`}>
                                <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200">
                                    <CheckSquare2 className="h-6 w-6 text-white" />
                                </div>
                                {!sidebarCollapsed && (
                                    <div>
                                        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                            Task Management
                                        </h1>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            Wednesday, 17 September 2025
                                        </p>
                                    </div>
                                )}
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        console.log('Toggling sidebar collapse');
                                        setSidebarCollapsed(!sidebarCollapsed);
                                    }}
                                    className="ml-auto p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                >
                                    {sidebarCollapsed ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                                </button>
                            </div>
                            
                            {/* User Info */}
                            {myEmployee && !sidebarCollapsed && (
                                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 rounded-xl border border-blue-100 dark:border-blue-800 hover:shadow-lg transition-all duration-200">
                                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white text-sm font-bold shadow-lg">
                                        {myEmployee.name.charAt(0)}
                                    </div>
                                    <div className="text-sm">
                                        <p className="font-medium text-gray-900 dark:text-white">{myEmployee.name}</p>
                                        <p className="text-gray-500 dark:text-gray-400">{myEmployee.department}</p>
                                    </div>
                                </div>
                            )}
                            {myEmployee && sidebarCollapsed && (
                                <div className="flex justify-center">
                                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white text-sm font-bold shadow-lg">
                                        {myEmployee.name.charAt(0)}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Enhanced Navigation */}
                        <div className="p-4">
                            {!sidebarCollapsed && (
                                <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3 px-2">Task Views</h3>
                            )}
                            <div className="space-y-2">
                                {[
                                    { key: 'assigned_to_me', label: 'My Tasks', icon: <User className="h-4 w-4" />, count: navigationCounts.myTasks, color: 'from-blue-500 to-cyan-500', route: '/tasks/my' },
                                    ...(isManager || isDirector ? [{ key: 'assigned_by_me', label: 'Assigned by Me', icon: <Users className="h-4 w-4" />, count: navigationCounts.assignedByMe, color: 'from-cyan-500 to-teal-500', route: '/tasks/assigned' }] : []),
                                    { key: 'my_department', label: 'Department', icon: <Building className="h-4 w-4" />, count: navigationCounts.departmentTasks, color: 'from-teal-500 to-green-500', route: '/tasks/department' },
                                    { key: 'urgent', label: 'Urgent', icon: <AlertTriangle className="h-4 w-4" />, count: navigationCounts.urgent, color: 'from-red-500 to-orange-500', route: '/tasks?priority=urgent' },
                                    { key: 'overdue', label: 'Overdue', icon: <Clock className="h-4 w-4" />, count: navigationCounts.overdue, color: 'from-orange-500 to-red-500', route: '/tasks?overdue=overdue' },
                                    ...(isDirector ? [{ key: 'all_tasks', label: 'All Tasks', icon: <Target className="h-4 w-4" />, count: navigationCounts.allTasks, color: 'from-purple-500 to-blue-500', route: '/tasks/all' }] : [])
                                ].map(tab => (
                                    <button
                                        key={tab.key}
                                        onClick={(e) => { 
                                            e.preventDefault(); 
                                            e.stopPropagation();
                                            console.log('Navigating to:', tab.route);
                                            console.log('Count for', tab.label, ':', tab.count);
                                            try {
                                                // Update active tab state before navigation
                                                setActiveTab(tab.key);
                                                // Use Inertia's visit method instead of get to prevent full page refresh
                                                router.visit(tab.route, {
                                                    preserveState: true,
                                                    preserveScroll: true,
                                                    replace: true
                                                });
                                            } catch (error) {
                                                console.error('Navigation error:', error);
                                            }
                                        }}
                                        className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-between'} px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 hover:scale-[1.02] group relative overflow-hidden ${
                                            activeTab === tab.key
                                                ? `bg-gradient-to-r ${tab.color} text-white shadow-lg`
                                                : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 hover:shadow-md dark:text-gray-300 dark:hover:bg-gray-700'
                                        }`}
                                        title={sidebarCollapsed ? tab.label : ''}
                                    >
                                        <div className={`flex items-center ${sidebarCollapsed ? '' : 'gap-3'}`}>
                                            <div className={`${activeTab === tab.key ? 'animate-pulse' : ''}`}>
                                                {tab.icon}
                                            </div>
                                            {!sidebarCollapsed && tab.label}
                                        </div>
                                        {!sidebarCollapsed && (
                                            <span className={`px-2 py-0.5 rounded-full text-xs font-bold transition-all duration-200 ${
                                                activeTab === tab.key
                                                    ? 'bg-white/20 text-white'
                                                    : 'bg-gray-200 text-gray-600 dark:bg-gray-600 dark:text-gray-300 group-hover:bg-white/20 group-hover:text-blue-600'
                                            }`}>
                                                {tab.count}
                                            </span>
                                        )}
                                        {activeTab === tab.key && (
                                            <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
                                        )}
                                    </button>
                                ))}
                            </div>
                            
                            {/* Team Management */}
                            {!sidebarCollapsed && (
                                <div className="mt-8">
                                    <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3 px-2">Team</h3>
                                    <div className="space-y-1">
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to team performance');
                                                try {
                                                    router.visit(route('tasks.team.performance'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <div className="flex items-center gap-3">
                                                <UserCheck className="h-4 w-4" />
                                                <span>Team Performance</span>
                                            </div>
                                            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">New</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to team');
                                                try {
                                                    router.visit(route('tasks.team'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <UserPlus className="h-4 w-4" />
                                            <span>Bulk Assign</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to team communication');
                                                try {
                                                    router.visit(route('tasks.team.communication'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <MessageSquare className="h-4 w-4" />
                                            <span>Team Chat</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to team');
                                                try {
                                                    router.visit(route('tasks.team'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Target className="h-4 w-4" />
                                            <span>Goals & KPIs</span>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Workflow & Tools */}
                            {!sidebarCollapsed && (
                                <div className="mt-8">
                                    <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3 px-2">Workflow</h3>
                                    <div className="space-y-1">
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to calendar');
                                                try {
                                                    router.visit(route('tasks.calendar'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Calendar className="h-4 w-4" />
                                            <span>Calendar View</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to automation');
                                                try {
                                                    router.visit(route('tasks.automation'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Workflow className="h-4 w-4" />
                                            <span>Automation</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to templates');
                                                try {
                                                    router.visit(route('tasks.templates'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <FileText className="h-4 w-4" />
                                            <span>Templates</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to categories');
                                                try {
                                                    router.visit(route('tasks.categories'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Layers className="h-4 w-4" />
                                            <span>Categories</span>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Reports & Analytics */}
                            {!sidebarCollapsed && (
                                <div className="mt-8">
                                    <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3 px-2">Reports</h3>
                                    <div className="space-y-1">
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to analytics');
                                                try {
                                                    router.visit(route('tasks.reports'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <BarChart3 className="h-4 w-4" />
                                            <span>Analytics</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to performance reports');
                                                try {
                                                    router.visit(route('tasks.reports'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <TrendingUp className="h-4 w-4" />
                                            <span>Performance</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to achievements');
                                                try {
                                                    router.visit(route('tasks.reports'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Award className="h-4 w-4" />
                                            <span>Achievements</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to export data');
                                                try {
                                                    router.visit(route('tasks.reports'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Download className="h-4 w-4" />
                                            <span>Export Data</span>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Management Tools */}
                            {!sidebarCollapsed && (
                                <div className="mt-8">
                                    <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3 px-2">Tools</h3>
                                    <div className="space-y-1">
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to import tasks');
                                                try {
                                                    router.visit('/tasks?search=import', {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Upload className="h-4 w-4" />
                                            <span>Import Tasks</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to archive');
                                                try {
                                                    router.visit('/tasks?status=completed', {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Archive className="h-4 w-4" />
                                            <span>Archive</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to backup');
                                                try {
                                                    router.visit('/reports', {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Database className="h-4 w-4" />
                                            <span>Backup</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to share reports');
                                                try {
                                                    router.visit(route('tasks.reports'), {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Share2 className="h-4 w-4" />
                                            <span>Share Reports</span>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Admin Section */}
                            {!sidebarCollapsed && (userRole === 'director' || userRole === 'admin') && (
                                <div className="mt-8">
                                    <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3 px-2">Administration</h3>
                                    <div className="space-y-1">
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Navigating to user management');
                                                try {
                                                    router.visit('/employees', {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Shield className="h-4 w-4" />
                                            <span>User Permissions</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                console.log('Navigating to system settings');
                                                try {
                                                    router.visit('/settings', {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <Settings className="h-4 w-4" />
                                            <span>System Settings</span>
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault();
                                                console.log('Navigating to audit log');
                                                try {
                                                    router.visit('/reports', {
                                                        preserveState: true,
                                                        preserveScroll: true,
                                                        replace: true
                                                    });
                                                } catch (error) {
                                                    console.error('Navigation error:', error);
                                                }
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                                        >
                                            <History className="h-4 w-4" />
                                            <span>Audit Log</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Create Task Button */}
                        <div className="p-4">
                            {(isManager || isDirector) && (
                                <Link
                                    href="/tasks/create"
                                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-green-600 text-white px-4 py-3 rounded-xl font-semibold text-sm shadow-xl hover:shadow-2xl hover:scale-[1.02] hover:from-blue-700 hover:to-green-700 transition-all duration-200"
                                >
                                    <Plus className="h-4 w-4" />
                                    New Task
                                </Link>
                            )}
                        </div>

                        {/* Statistics Overview */}
                        <div className={`p-4 space-y-3 ${sidebarCollapsed ? 'hidden' : ''}`}>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Overview Stats</h3>
                                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { title: 'Total', count: navigationCounts.myTasks, icon: <Target className="h-3 w-3" />, color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-50 dark:bg-blue-900/20' },
                                    { title: 'In Progress', count: taskStats.inProgress, icon: <RefreshCw className="h-3 w-3" />, color: 'from-cyan-500 to-green-500', bgColor: 'bg-cyan-50 dark:bg-cyan-900/20' },
                                    { title: 'Done', count: taskStats.completed, icon: <CheckCircle className="h-3 w-3" />, color: 'from-green-500 to-emerald-500', bgColor: 'bg-green-50 dark:bg-green-900/20' },
                                    { title: 'Urgent', count: navigationCounts.urgent, icon: <Zap className="h-3 w-3" />, color: 'from-red-500 to-orange-500', bgColor: 'bg-red-50 dark:bg-red-900/20' },
                                ].map((stat, index) => (
                                    <div key={index} className={`p-3 ${stat.bgColor} rounded-xl border border-white/50 hover:shadow-lg transition-all duration-200 hover:scale-105 group cursor-pointer`}>
                                        <div className="flex items-center justify-between mb-2">
                                            <div className={`h-6 w-6 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center text-white shadow-sm group-hover:shadow-md transition-shadow`}>
                                                {stat.icon}
                                            </div>
                                            <span className="text-lg font-bold text-gray-900 dark:text-white group-hover:scale-110 transition-transform">{stat.count}</span>
                                        </div>
                                        <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">{stat.title}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Activity */}
                        {!sidebarCollapsed && showNotifications && (
                            <div className="p-4 border-t border-gray-200 dark:border-gray-700 max-h-80 overflow-y-auto">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Recent Activity</h3>
                                    <button 
                                        onClick={(e) => {
                                            e.preventDefault();
                                            console.log('Closing notifications');
                                            setShowNotifications(false);
                                        }}
                                        className="text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        <XCircle className="h-4 w-4" />
                                    </button>
                                </div>
                                <div className="space-y-3">
                                    {recentActivities.map((activity: any, index: any) => (
                                        <div key={activity.id} className={`p-3 rounded-lg border transition-all duration-200 hover:shadow-md cursor-pointer ${
                                            activity.urgent 
                                                ? 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800' 
                                                : 'bg-gray-50 border-gray-200 dark:bg-gray-700/50 dark:border-gray-600'
                                        }`}>
                                            <div className="flex items-start gap-3">
                                                <div className={`h-6 w-6 rounded-full flex items-center justify-center text-white text-xs ${
                                                    activity.type === 'task_created' ? 'bg-blue-500' :
                                                    activity.type === 'task_completed' ? 'bg-green-500' :
                                                    activity.type === 'deadline_warning' ? 'bg-orange-500' :
                                                    'bg-purple-500'
                                                }`}>
                                                    {activity.type === 'task_created' ? <Plus className="h-3 w-3" /> :
                                                     activity.type === 'task_completed' ? <CheckCircle className="h-3 w-3" /> :
                                                     activity.type === 'deadline_warning' ? <AlertTriangle className="h-3 w-3" /> :
                                                     <MessageSquare className="h-3 w-3" />}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm text-gray-900 dark:text-white font-medium">{activity.message}</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                                                </div>
                                                {activity.urgent && (
                                                    <div className="h-2 w-2 bg-red-500 rounded-full animate-pulse"></div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 p-8">
                        {/* Header */}
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                                {view === 'assigned_tasks' && 'Tasks Assigned by Me'}
                                {view === 'department_tasks' && 'Department Tasks'}
                                {view === 'all_tasks' && 'All Tasks'}
                                {(!view || view === 'my_tasks') && 'My Tasks'}
                                {' '}({tasks.data.length})
                            </h2>
                            
                            {/* Search and Filters */}
                            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search tasks..."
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
                                    <option value="pending">Pending</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                                <select 
                                    value={filterPriority}
                                    onChange={(e) => setFilterPriority(e.target.value)}
                                    className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                                >
                                    <option value="all">All Priority</option>
                                    <option value="urgent">Urgent</option>
                                    <option value="high">High</option>
                                    <option value="medium">Medium</option>
                                    <option value="low">Low</option>
                                </select>
                                <button 
                                    onClick={(e) => { 
                                        e.preventDefault(); 
                                        console.log('Toggling advanced filters');
                                        setShowAdvancedFilters(!showAdvancedFilters); 
                                    }}
                                    className="px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 shadow-sm flex items-center gap-2"
                                >
                                    <Filter className="h-4 w-4" />
                                    <span>Filters</span>
                                </button>
                            </div>
                            
                            {/* Advanced Filters - Hidden by default, shown when filter button is clicked */}
                            {showAdvancedFilters && (
                                <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        <select 
                                            value={filterDepartment}
                                            onChange={(e) => setFilterDepartment(e.target.value)}
                                            className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                        >
                                            <option value="all">All Departments</option>
                                            {filterOptions.departments.map((dept: string) => (
                                                <option key={dept} value={dept}>{dept}</option>
                                            ))}
                                        </select>
                                        
                                        <select 
                                            value={filterAssignedTo}
                                            onChange={(e) => setFilterAssignedTo(e.target.value)}
                                            className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                        >
                                            <option value="all">All Assignees</option>
                                            {filterOptions.employees.map((emp: { id: number; name: string }) => (
                                                <option key={emp.id} value={emp.id}>{emp.name}</option>
                                            ))}
                                        </select>
                                        
                                        <select 
                                            value={filterAssignedBy}
                                            onChange={(e) => setFilterAssignedBy(e.target.value)}
                                            className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                        >
                                            <option value="all">All Assigners</option>
                                            {filterOptions.employees.map((emp: { id: number; name: string }) => (
                                                <option key={emp.id} value={emp.id}>{emp.name}</option>
                                            ))}
                                        </select>
                                        
                                        <select 
                                            value={filterOverdue}
                                            onChange={(e) => setFilterOverdue(e.target.value)}
                                            className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                        >
                                            <option value="all">All Tasks</option>
                                            <option value="overdue">Overdue Only</option>
                                        </select>
                                        
                                        <select 
                                            value={filterDueSoon}
                                            onChange={(e) => setFilterDueSoon(e.target.value)}
                                            className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                        >
                                            <option value="all">All Tasks</option>
                                            <option value="due_soon">Due Soon (3 days)</option>
                                        </select>
                                    </div>
                                    
                                    <div className="flex justify-end mt-4 gap-2">
                                        <button 
                                            onClick={(e) => {
                                                e.preventDefault();
                                                console.log('Resetting filters');
                                                setFilterDepartment('all');
                                                setFilterAssignedTo('all');
                                                setFilterAssignedBy('all');
                                                setFilterOverdue('all');
                                                setFilterDueSoon('all');
                                            }}
                                            className="px-4 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                        >
                                            Reset Filters
                                        </button>
                                        <button 
                                            onClick={() => {
                                                console.log('Applying filters');
                                                // Apply filters by refreshing the page with new query parameters
                                                const params = new URLSearchParams();
                                                if (filterStatus !== 'all') params.set('status', filterStatus);
                                                if (filterPriority !== 'all') params.set('priority', filterPriority);
                                                if (searchQuery) params.set('search', searchQuery);
                                                if (filterDepartment !== 'all') params.set('department', filterDepartment);
                                                if (filterAssignedTo !== 'all') params.set('assigned_to', filterAssignedTo);
                                                if (filterAssignedBy !== 'all') params.set('assigned_by', filterAssignedBy);
                                                if (filterOverdue !== 'all') params.set('overdue', filterOverdue);
                                                if (filterDueSoon !== 'all') params.set('due_soon', filterDueSoon);
                                                
                                                router.visit('/tasks', {
                                                    data: Object.fromEntries(params),
                                                    preserveState: true,
                                                    preserveScroll: true,
                                                    replace: true
                                                });
                                            }}
                                            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200"
                                        >
                                            Apply Filters
                                        </button>
                                    </div>
                                </div>
                            )}
                            
                            {/* Bulk Actions */}
                            {selectedTasks.size > 0 && (
                                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                                            {selectedTasks.size} task{selectedTasks.size !== 1 ? 's' : ''} selected
                                        </span>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Clearing selection');
                                                clearAllSelection(); 
                                            }}
                                            className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                                        >
                                            Clear selection
                                        </button>
                                        <button 
                                            onClick={(e) => { 
                                                e.preventDefault(); 
                                                e.stopPropagation();
                                                console.log('Selecting all tasks');
                                                selectAllTasks(); 
                                            }}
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
                                            <option value="mark_complete">Mark as Complete</option>
                                            <option value="mark_progress">Mark as In Progress</option>
                                            <option value="mark_pending">Mark as Pending</option>
                                            <option value="set_urgent">Set Priority: Urgent</option>
                                            <option value="set_high">Set Priority: High</option>
                                            <option value="export">Export Selected</option>
                                            <option value="delete">Delete Selected</option>
                                        </select>
                                        <button 
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                console.log('Handling bulk action:', bulkAction);
                                                handleBulkAction();
                                            }}
                                            disabled={!bulkAction}
                                            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Tasks List */}
                        <div className="space-y-4">
                            {tasks.data.map((task, index) => (
                                <div 
                                    key={task.id} 
                                    className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-700 transition-all duration-200 relative"
                                >
                                    {/* Checkbox for selection */}
                                    <div className="absolute top-4 left-4">
                                        <input
                                            type="checkbox"
                                            checked={selectedTasks.has(task.id)}
                                            onChange={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                toggleTaskSelection(task.id);
                                            }}
                                            className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                                        />
                                    </div>
                                    
                                    <div className="flex items-start justify-between pl-8">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-3">
                                                <h3 
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        console.log('Toggling task expansion for task:', task.id);
                                                        toggleTaskExpansion(task.id);
                                                    }}
                                                    className="text-lg font-semibold text-gray-900 dark:text-white cursor-pointer hover:underline"
                                                >
                                                    {task.title}
                                                </h3>
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                    task.status === 'completed' ? 'bg-green-100 text-green-800' :
                                                    task.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {task.status.replace('_', ' ').toUpperCase()}
                                                </span>
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                    task.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                                                    task.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                                                    task.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
                                                    'bg-gray-100 text-gray-800'
                                                }`}>
                                                    {task.priority.toUpperCase()}
                                                </span>
                                            </div>
                                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                                {task.description}
                                            </p>
                                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                                                <span className="flex items-center gap-1">
                                                    <User className="h-4 w-4" />
                                                    From: {task.assignedBy?.name || 'Unknown'}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Users className="h-4 w-4" />
                                                    To: {task.assignedTo?.name || 'Unknown'}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-4 w-4" />
                                                    Due: {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No due date'}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Building className="h-4 w-4" />
                                                    {task.department || 'No department'}
                                                </span>
                                            </div>
                                            {/* Notes are handled in the backend now */}
                                        </div>
                                        
                                        <div className="flex gap-2">
                                            <Link
                                                href={`/tasks/${task.id}/notes`}
                                                className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 transition-colors"
                                            >
                                                <MessageSquare className="h-4 w-4" />
                                            </Link>
                                            <Link
                                                href={`/tasks/${task.id}`}
                                                className="p-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </Link>
                                            {(userRole === 'admin' || userRole === 'hr' || userRole === 'director' || task.assigned_by_id === auth?.user?.id) && (
                                                <Link
                                                    href={`/tasks/${task.id}/edit`}
                                                    className="p-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Link>
                                            )}
                                            {(userRole === 'admin' || userRole === 'hr' || userRole === 'director' || task.assigned_by_id === auth?.user?.id) && (
                                                <button 
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        console.log('Deleting task:', task.id);
                                                    }}
                                                    className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50 transition-colors"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Progress Bar */}
                                    <div className="mt-4">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-sm text-gray-700">Progress</span>
                                            <span className="text-sm font-bold">{task.progress || 0}%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div 
                                                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-green-500"
                                                style={{ width: `${task.progress || 0}%` }}
                                            ></div>
                                        </div>
                                    </div>

                                    {/* Task Actions */}
                                    <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                                        <button 
                                            onClick={(e) => {
                                                e.preventDefault();
                                                console.log('Adding note to task');
                                            }}
                                            className="px-3 py-1.5 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 transition-colors"
                                        >
                                            Add Note
                                        </button>
                                        <button 
                                            onClick={(e) => {
                                                e.preventDefault();
                                                console.log('Marking task as in progress');
                                            }}
                                            className="px-3 py-1.5 text-xs bg-green-50 text-green-600 rounded-lg hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-900/50 transition-colors"
                                        >
                                            Mark Progress
                                        </button>
                                        <button 
                                            onClick={(e) => {
                                                e.preventDefault();
                                                console.log('Attaching file to task');
                                            }}
                                            className="px-3 py-1.5 text-xs bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400 dark:hover:bg-purple-900/50 transition-colors"
                                        >
                                            Attach File
                                        </button>
                                        <button 
                                            onClick={(e) => {
                                                e.preventDefault();
                                                console.log('Setting reminder for task');
                                            }}
                                            className="px-3 py-1.5 text-xs bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400 dark:hover:bg-yellow-900/50 transition-colors"
                                        >
                                            Set Reminder
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}