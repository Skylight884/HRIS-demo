import React, { useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import { 
    User, 
    Users, 
    Building, 
    AlertTriangle, 
    Clock, 
    Target, 
    MessageSquare, 
    UserPlus, 
    Calendar, 
    Workflow, 
    FileText, 
    Layers, 
    BarChart3, 
    TrendingUp, 
    Award, 
    Download, 
    Upload, 
    Archive, 
    Database, 
    Shield, 
    Share2,
    Plus,
    ChevronRight,
    ChevronDown,
    CheckSquare2,
    UserCheck,
    RefreshCw,
    CheckCircle,
    Zap,
    Settings,
    History
} from 'lucide-react';

interface TaskSidebarProps {
    activeTab?: string;
    onTabChange?: (tab: string) => void;
    myEmployee: any;
    auth: any;
    taskCounts?: {
        my_tasks?: number;
        assigned_by_me?: number;
        department_tasks?: number;
        all_tasks?: number;
        urgent?: number;
        overdue?: number;
    };
    navigationCounts?: {
        myTasks?: number;
        assignedByMe?: number;
        departmentTasks?: number;
        allTasks?: number;
        urgent?: number;
        overdue?: number;
    };
    sidebarCollapsed?: boolean;
    onSidebarToggle?: (collapsed: boolean) => void;
}

export default function TaskSidebar({
    activeTab = 'assigned_to_me',
    onTabChange,
    myEmployee,
    auth,
    taskCounts,
    navigationCounts,
    sidebarCollapsed: controlledSidebarCollapsed,
    onSidebarToggle
}: TaskSidebarProps) {
    const userRole = auth?.user?.role;
    const isDirector = userRole === 'director';
    const isManager = ['manager', 'admin', 'hr', 'director'].includes(userRole);
    
    // Local state for sidebar collapse if not controlled
    const [localSidebarCollapsed, setLocalSidebarCollapsed] = useState(false);
    const sidebarCollapsed = controlledSidebarCollapsed !== undefined ? controlledSidebarCollapsed : localSidebarCollapsed;
    const setSidebarCollapsed = onSidebarToggle || setLocalSidebarCollapsed;

    // Use task counts from props or fallback to calculating from current tasks
    const navCounts = navigationCounts || {
        myTasks: taskCounts?.my_tasks || 0,
        assignedByMe: taskCounts?.assigned_by_me || 0,
        departmentTasks: taskCounts?.department_tasks || 0,
        allTasks: taskCounts?.all_tasks || 0,
        urgent: taskCounts?.urgent || 0,
        overdue: taskCounts?.overdue || 0,
    };

    const handleTabChange = (tabKey: string, route: string) => {
        if (onTabChange) {
            onTabChange(tabKey);
        }
        try {
            router.visit(route, {
                preserveState: true,
                preserveScroll: true,
                replace: true
            });
        } catch (error) {
            console.error('Navigation error:', error);
        }
    };

    return (
        <div className={`${sidebarCollapsed ? 'w-20' : 'w-96'} bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen shadow-xl transition-all duration-300 relative`}>
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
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
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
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
                        { key: 'assigned_to_me', label: 'My Tasks', icon: <User className="h-4 w-4" />, count: navCounts.myTasks, color: 'from-blue-500 to-cyan-500', route: '/tasks/my' },
                        ...(isManager || isDirector ? [{ key: 'assigned_by_me', label: 'Assigned by Me', icon: <Users className="h-4 w-4" />, count: navCounts.assignedByMe, color: 'from-cyan-500 to-teal-500', route: '/tasks/assigned' }] : []),
                        { key: 'my_department', label: 'Department', icon: <Building className="h-4 w-4" />, count: navCounts.departmentTasks, color: 'from-teal-500 to-green-500', route: '/tasks/department' },
                        { key: 'urgent', label: 'Urgent', icon: <AlertTriangle className="h-4 w-4" />, count: navCounts.urgent, color: 'from-red-500 to-orange-500', route: '/tasks?priority=urgent' },
                        { key: 'overdue', label: 'Overdue', icon: <Clock className="h-4 w-4" />, count: navCounts.overdue, color: 'from-orange-500 to-red-500', route: '/tasks?overdue=overdue' },
                        ...(isDirector ? [{ key: 'all_tasks', label: 'All Tasks', icon: <Target className="h-4 w-4" />, count: navCounts.allTasks, color: 'from-purple-500 to-blue-500', route: '/tasks/all' }] : [])
                    ].map(tab => (
                        <button
                            key={tab.key}
                            onClick={() => handleTabChange(tab.key, tab.route)}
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
                                onClick={() => handleTabChange('team_performance', route('tasks.team.performance'))}
                                className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <div className="flex items-center gap-3">
                                    <UserCheck className="h-4 w-4" />
                                    <span>Team Performance</span>
                                </div>
                                <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">New</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('team_assign', route('tasks.team'))}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <UserPlus className="h-4 w-4" />
                                <span>Bulk Assign</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('team_communication', route('tasks.team.communication'))}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <MessageSquare className="h-4 w-4" />
                                <span>Team Chat</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('team_goals', route('tasks.team'))}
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
                                onClick={() => handleTabChange('calendar', route('tasks.calendar'))}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <Calendar className="h-4 w-4" />
                                <span>Calendar View</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('automation', route('tasks.automation'))}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <Workflow className="h-4 w-4" />
                                <span>Automation</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('templates', route('tasks.templates'))}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <FileText className="h-4 w-4" />
                                <span>Templates</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('categories', route('tasks.categories'))}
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
                                onClick={() => handleTabChange('analytics', route('tasks.reports'))}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <BarChart3 className="h-4 w-4" />
                                <span>Analytics</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('performance', route('tasks.reports.performance'))}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <TrendingUp className="h-4 w-4" />
                                <span>Performance</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('achievements', route('tasks.reports.achievements'))}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <Award className="h-4 w-4" />
                                <span>Achievements</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('export', route('tasks.reports.export-data'))}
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
                                onClick={() => handleTabChange('import', '/tasks/tools/import-tasks')}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <Upload className="h-4 w-4" />
                                <span>Import Tasks</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('archive', '/tasks/tools/archive')}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <Archive className="h-4 w-4" />
                                <span>Archive</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('backup', '/tasks/tools/backup')}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <Database className="h-4 w-4" />
                                <span>Backup</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('share', '/tasks/tools/share-reports')}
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
                                onClick={() => handleTabChange('user_permissions', '/tasks/administration/user-permissions')}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <Shield className="h-4 w-4" />
                                <span>User Permissions</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('system_settings', '/tasks/administration/system-settings')}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/20 dark:hover:to-green-900/20 transition-all duration-200 group"
                            >
                                <Settings className="h-4 w-4" />
                                <span>System Settings</span>
                            </button>
                            <button 
                                onClick={() => handleTabChange('audit_log', '/tasks/administration/audit-log')}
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
                    <a
                        href="/tasks/create"
                        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-green-600 text-white px-4 py-3 rounded-xl font-semibold text-sm shadow-xl hover:shadow-2xl hover:scale-[1.02] hover:from-blue-700 hover:to-green-700 transition-all duration-200"
                    >
                        <Plus className="h-4 w-4" />
                        New Task
                    </a>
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
                        { title: 'Total', count: navCounts.myTasks, icon: <Target className="h-3 w-3" />, color: 'from-blue-500 to-cyan-500', bgColor: 'bg-blue-50 dark:bg-blue-900/20' },
                        { title: 'In Progress', count: 0, icon: <RefreshCw className="h-3 w-3" />, color: 'from-cyan-500 to-green-500', bgColor: 'bg-cyan-50 dark:bg-cyan-900/20' },
                        { title: 'Done', count: 0, icon: <CheckCircle className="h-3 w-3" />, color: 'from-green-500 to-emerald-500', bgColor: 'bg-green-50 dark:bg-green-900/20' },
                        { title: 'Urgent', count: navCounts.urgent, icon: <Zap className="h-3 w-3" />, color: 'from-red-500 to-orange-500', bgColor: 'bg-red-50 dark:bg-red-900/20' },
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
        </div>
    );
}