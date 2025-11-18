import React, { useState } from 'react';
import { Head, usePage, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import {
    Bell,
    CheckCircle,
    AlertTriangle,
    Clock,
    Calendar,
    User,
    ChevronDown,
    ChevronRight,
    X,
    Check,
    Filter,
    Search
} from 'lucide-react';

interface TaskNotification {
    id: number;
    task_id: number;
    type: string;
    title: string;
    message: string;
    priority: string;
    is_read: boolean;
    read_at: string | null;
    scheduled_at: string | null;
    created_at: string;
    task: {
        id: number;
        title: string;
    };
}

interface PageData {
    notifications: {
        data: TaskNotification[];
        links: any[];
        meta: any;
    };
    auth: any;
}

export default function TaskNotifications() {
    const { notifications, auth } = usePage().props as unknown as PageData;
    const userRole = auth?.user?.role;

    const [expandedNotifications, setExpandedNotifications] = useState<Set<number>>(new Set());
    const [filterPriority, setFilterPriority] = useState('all');
    const [filterType, setFilterType] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const toggleNotificationExpansion = (notificationId: number) => {
        const newExpanded = new Set(expandedNotifications);
        if (newExpanded.has(notificationId)) {
            newExpanded.delete(notificationId);
        } else {
            newExpanded.add(notificationId);
        }
        setExpandedNotifications(newExpanded);
    };

    const markAsRead = (notificationId: number) => {
        // Implementation for marking as read
        console.log('Marking notification as read:', notificationId);
    };

    const markAllAsRead = () => {
        // Implementation for marking all as read
        console.log('Marking all notifications as read');
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'urgent': return 'text-red-600 bg-red-100 border-red-200';
            case 'high': return 'text-orange-600 bg-orange-100 border-orange-200';
            case 'medium': return 'text-blue-600 bg-blue-100 border-blue-200';
            case 'low': return 'text-gray-600 bg-gray-100 border-gray-200';
            default: return 'text-gray-600 bg-gray-100 border-gray-200';
        }
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'reminder': return '⏰';
            case 'deadline': return '⚠️';
            case 'assignment': return '📋';
            case 'update': return '✏️';
            case 'completion': return '✅';
            case 'comment': return '💬';
            default: return '📢';
        }
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Notifications', href: route('tasks.notifications') }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Task Notifications - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                    Task Notifications
                                </h1>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Stay updated with your task activities and reminders
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={markAllAsRead}
                                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200"
                                >
                                    Mark All as Read
                                </button>
                            </div>
                        </div>

                        {/* Search and Filters */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search notifications..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
                                />
                            </div>
                            <select 
                                value={filterPriority}
                                onChange={(e) => setFilterPriority(e.target.value)}
                                className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                            >
                                <option value="all">All Priorities</option>
                                <option value="urgent">Urgent</option>
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                            </select>
                            <select 
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                            >
                                <option value="all">All Types</option>
                                <option value="reminder">Reminders</option>
                                <option value="deadline">Deadlines</option>
                                <option value="assignment">Assignments</option>
                                <option value="update">Updates</option>
                                <option value="completion">Completions</option>
                                <option value="comment">Comments</option>
                            </select>
                            <button className="px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 shadow-sm">
                                <Filter className="h-4 w-4" />
                            </button>
                        </div>
                    </div>

                    {/* Notifications List */}
                    <div className="space-y-4">
                        {!notifications || !notifications.data || notifications.data.length === 0 ? (
                            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8 text-center">
                                <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                    No notifications
                                </h3>
                                <p className="text-gray-500 dark:text-gray-400">
                                    You don't have any task notifications at the moment.
                                </p>
                            </div>
                        ) : (
                            notifications.data.map((notification) => (
                                <div 
                                    key={notification.id} 
                                    className={`bg-white dark:bg-gray-800 rounded-xl border ${
                                        notification.is_read 
                                            ? 'border-gray-200 dark:border-gray-700' 
                                            : 'border-blue-200 dark:border-blue-700 bg-blue-50/50 dark:bg-blue-900/10'
                                    } p-6 hover:shadow-lg transition-all duration-200 relative`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`h-10 w-10 rounded-full flex items-center justify-center text-lg ${
                                            notification.is_read 
                                                ? 'bg-gray-100 dark:bg-gray-700 text-gray-500' 
                                                : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                        }`}>
                                            {getTypeIcon(notification.type)}
                                        </div>
                                        
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <h3 className={`font-medium ${
                                                        notification.is_read 
                                                            ? 'text-gray-700 dark:text-gray-300' 
                                                            : 'text-gray-900 dark:text-white'
                                                    }`}>
                                                        {notification.title}
                                                    </h3>
                                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                                                        {notification.message}
                                                    </p>
                                                    {notification.task && (
                                                        <div className="mt-2 flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400">
                                                            <span>Task:</span>
                                                            <Link 
                                                                href={`/tasks/${notification.task.id}`} 
                                                                className="hover:underline"
                                                            >
                                                                {notification.task.title}
                                                            </Link>
                                                        </div>
                                                    )}
                                                </div>
                                                
                                                <div className="flex flex-col items-end gap-2">
                                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityColor(notification.priority)}`}>
                                                        {notification.priority.toUpperCase()}
                                                    </span>
                                                    <span className="text-xs text-gray-500 dark:text-gray-400">
                                                        {new Date(notification.created_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                                                <button
                                                    onClick={() => markAsRead(notification.id)}
                                                    className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                                                >
                                                    {notification.is_read ? 'Mark as Unread' : 'Mark as Read'}
                                                </button>
                                                <Link
                                                    href={notification.task ? `/tasks/${notification.task.id}` : '#'}
                                                    className="text-xs text-gray-600 dark:text-gray-400 hover:underline"
                                                >
                                                    View Task
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Pagination */}
                    {notifications.meta && (
                        <div className="mt-8 flex items-center justify-between">
                            <div className="text-sm text-gray-700 dark:text-gray-300">
                                Showing {notifications.meta.from} to {notifications.meta.to} of {notifications.meta.total} notifications
                            </div>
                            <div className="flex gap-2">
                                {notifications.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                        className={`px-3 py-1.5 text-sm rounded-lg ${
                                            link.active
                                                ? 'bg-blue-600 text-white'
                                                : link.url
                                                    ? 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                                                    : 'text-gray-400 cursor-not-allowed'
                                        }`}
                                        preserveState
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}