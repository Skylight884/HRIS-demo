import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Bell, Check, CheckCheck, Filter, Search, Trash2, X } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Notifications', href: '/notifications' },
];

export default function NotificationsIndex() {
    const { props } = usePage<{
        notifications: any;
        unreadCount: number;
        stats: any;
        userRole: string;
        filters: any;
    }>();
    const { notifications, unreadCount, stats, userRole, filters } = props;

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState(filters.type || 'all');
    const [selectedPriority, setSelectedPriority] = useState(filters.priority || 'all');
    const [selectedStatus, setSelectedStatus] = useState(filters.status || 'all');
    const [expandedNotifications, setExpandedNotifications] = useState<Set<number>>(new Set());

    const handleFilterChange = (filterType: string, value: string) => {
        const newFilters = { ...filters, [filterType]: value };
        router.get('/notifications', newFilters, { preserveState: true });
    };

    const handleMarkAsRead = (notificationId: number) => {
        router.post(route('notifications.mark-read'), { notification_id: notificationId }, { preserveScroll: true });
    };

    const handleMarkAllAsRead = () => {
        router.post(route('notifications.mark-all-read'), {}, { preserveScroll: true });
    };

    const handleDelete = (notificationId: number) => {
        if (confirm('Are you sure you want to delete this notification?')) {
            router.delete(route('notifications.delete'), { data: { notification_id: notificationId } }, { preserveScroll: true });
        }
    };

    const toggleNotificationExpansion = (notificationId: number) => {
        const newExpanded = new Set(expandedNotifications);
        if (newExpanded.has(notificationId)) {
            newExpanded.delete(notificationId);
        } else {
            newExpanded.add(notificationId);
        }
        setExpandedNotifications(newExpanded);
    };

    const getRoleBasedDescription = () => {
        switch (userRole) {
            case 'admin':
            case 'hr':
            case 'director':
                return 'View all system notifications, approvals, and alerts';
            case 'manager':
                return 'Monitor team notifications and department updates';
            case 'user':
                return 'Stay updated with your personal notifications and updates';
            default:
                return 'View your personalized notifications';
        }
    };

    const getNotificationActions = (notification: any) => {
        const actions = [];

        if (notification.status === 'unread') {
            actions.push(
                <Button
                    key="mark-read"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleMarkAsRead(notification.id)}
                    className="h-8 px-2 text-blue-600 hover:bg-blue-50"
                >
                    <Check className="h-4 w-4" />
                </Button>,
            );
        }

        actions.push(
            <Button
                key="delete"
                variant="ghost"
                size="sm"
                onClick={() => handleDelete(notification.id)}
                className="h-8 px-2 text-red-600 hover:bg-red-50"
            >
                <Trash2 className="h-4 w-4" />
            </Button>,
        );

        return actions;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Notifications - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-green-50">
                <div className="mx-auto max-w-7xl px-6 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg">
                            <Bell className="h-10 w-10" />
                        </div>
                        <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent">
                            Notifications
                        </h1>
                        <p className="mt-2 text-xl text-gray-600">{getRoleBasedDescription()}</p>
                        <div className="mt-3 flex items-center justify-center gap-2">
                            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                                {unreadCount} Unread
                            </Badge>
                            <Badge variant="secondary" className="bg-green-100 text-green-700">
                                {stats.total} Total
                            </Badge>
                        </div>
                    </div>

                    <div className="space-y-8">
                        {/* Statistics Cards */}
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                                            <Bell className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Total</p>
                                            <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                                            <X className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Unread</p>
                                            <p className="text-2xl font-bold text-gray-800">{stats.unread}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-green-600">
                                            <CheckCheck className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Read</p>
                                            <p className="text-2xl font-bold text-gray-800">{stats.read}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                                            <Filter className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Types</p>
                                            <p className="text-2xl font-bold text-gray-800">{Object.keys(stats.byType || {}).length}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Filters and Actions */}
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div className="flex flex-1 flex-col gap-4 md:flex-row md:items-center">
                                <div className="relative max-w-md flex-1">
                                    <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    <Input
                                        type="text"
                                        placeholder="Search notifications..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="rounded-xl border-gray-200 bg-white pl-10 shadow-sm focus:border-blue-500"
                                    />
                                </div>

                                <div className="flex gap-2">
                                    <Select
                                        value={selectedType}
                                        onValueChange={(value) => {
                                            setSelectedType(value);
                                            handleFilterChange('type', value);
                                        }}
                                    >
                                        <SelectTrigger className="w-40 rounded-xl border-gray-200 bg-white shadow-sm">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Types</SelectItem>
                                            <SelectItem value="asset_transfer">Asset Transfer</SelectItem>
                                            <SelectItem value="asset_return">Asset Return</SelectItem>
                                            <SelectItem value="attendance_warning">Attendance Warning</SelectItem>
                                            <SelectItem value="salary_update">Salary Update</SelectItem>
                                            <SelectItem value="leave_request">Leave Request</SelectItem>
                                            <SelectItem value="performance_review">Performance Review</SelectItem>
                                            <SelectItem value="system_alert">System Alert</SelectItem>
                                            <SelectItem value="approval_request">Approval Request</SelectItem>
                                        </SelectContent>
                                    </Select>

                                    <Select
                                        value={selectedPriority}
                                        onValueChange={(value) => {
                                            setSelectedPriority(value);
                                            handleFilterChange('priority', value);
                                        }}
                                    >
                                        <SelectTrigger className="w-40 rounded-xl border-gray-200 bg-white shadow-sm">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Priorities</SelectItem>
                                            <SelectItem value="urgent">Urgent</SelectItem>
                                            <SelectItem value="high">High</SelectItem>
                                            <SelectItem value="medium">Medium</SelectItem>
                                            <SelectItem value="low">Low</SelectItem>
                                        </SelectContent>
                                    </Select>

                                    <Select
                                        value={selectedStatus}
                                        onValueChange={(value) => {
                                            setSelectedStatus(value);
                                            handleFilterChange('status', value);
                                        }}
                                    >
                                        <SelectTrigger className="w-40 rounded-xl border-gray-200 bg-white shadow-sm">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Status</SelectItem>
                                            <SelectItem value="unread">Unread</SelectItem>
                                            <SelectItem value="read">Read</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button
                                    onClick={handleMarkAllAsRead}
                                    variant="outline"
                                    className="rounded-xl border-gray-300 bg-white text-gray-700 shadow-sm hover:bg-gray-50"
                                >
                                    <CheckCheck className="mr-2 h-4 w-4" />
                                    Mark All Read
                                </Button>
                            </div>
                        </div>

                        {/* Notifications List */}
                        <div className="space-y-4">
                            {notifications.data && notifications.data.length > 0 ? (
                                notifications.data.map((notification: any) => (
                                    <Card
                                        key={notification.id}
                                        className={`overflow-hidden rounded-xl border transition-all hover:shadow-md ${
                                            notification.status === 'unread' ? 'border-blue-200 bg-blue-50/50' : 'border-gray-200 bg-white'
                                        }`}
                                    >
                                        <CardContent className="p-6">
                                            {/* Email Header */}
                                            <div className="mb-4 border-b border-gray-200 pb-4">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-blue-200 bg-gradient-to-r from-blue-100 to-green-100 text-2xl shadow-sm">
                                                            {notification.getTypeIcon ? notification.getTypeIcon() : '📢'}
                                                        </div>
                                                        <div>
                                                            <h3
                                                                className={`text-lg font-semibold ${
                                                                    notification.status === 'unread' ? 'text-blue-800' : 'text-gray-800'
                                                                }`}
                                                            >
                                                                {notification.title}
                                                            </h3>
                                                            <div className="mt-1 space-y-1">
                                                                <p className="flex items-center gap-1 text-sm text-gray-600">
                                                                    <span className="font-medium">From:</span>
                                                                    <span className="font-medium text-blue-600">
                                                                        {notification.getSenderName ? notification.getSenderName() : 'HRIS System'}
                                                                    </span>
                                                                    <span className="text-gray-500">
                                                                        &lt;
                                                                        {notification.getSenderEmail
                                                                            ? notification.getSenderEmail()
                                                                            : 'noreply@hris.com'}
                                                                        &gt;
                                                                    </span>
                                                                </p>
                                                                <p className="flex items-center gap-1 text-sm text-gray-500">
                                                                    <span className="font-medium">Date:</span>
                                                                    <span>{new Date(notification.created_at).toLocaleString()}</span>
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        {notification.status === 'unread' && (
                                                            <Badge className="border border-blue-200 bg-blue-100 text-blue-700">📬 New</Badge>
                                                        )}
                                                        <Badge
                                                            className={
                                                                notification.getPriorityColor
                                                                    ? notification.getPriorityColor()
                                                                    : 'bg-gray-100 text-gray-600'
                                                            }
                                                        >
                                                            {notification.priority}
                                                        </Badge>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Email Body Preview */}
                                            <div className="mb-4">
                                                <p
                                                    className="overflow-hidden text-ellipsis text-gray-600"
                                                    style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}
                                                >
                                                    {notification.message}
                                                </p>
                                                <button
                                                    onClick={() => toggleNotificationExpansion(notification.id)}
                                                    className="mt-2 text-sm text-blue-600 hover:text-blue-800 hover:underline"
                                                >
                                                    {expandedNotifications.has(notification.id) ? 'Show less' : 'Read more'}
                                                </button>
                                            </div>

                                            {/* Expanded Email Content */}
                                            {expandedNotifications.has(notification.id) && (
                                                <div className="mb-4 rounded-lg border border-blue-200 bg-gradient-to-r from-blue-50 to-green-50 p-4">
                                                    <div className="space-y-4">
                                                        <div className="border-b border-blue-200 pb-3">
                                                            <h4 className="flex items-center gap-2 font-semibold text-blue-800">📧 Subject:</h4>
                                                            <p className="mt-1 font-medium text-gray-800">{notification.title}</p>
                                                        </div>
                                                        <div>
                                                            <h4 className="mb-2 flex items-center gap-2 font-semibold text-blue-800">💬 Message:</h4>
                                                            <div className="mt-2 rounded-lg border border-gray-200 bg-white p-4 whitespace-pre-wrap text-gray-700 shadow-sm">
                                                                {notification.message}
                                                            </div>
                                                        </div>
                                                        {notification.data && Object.keys(notification.data).length > 0 && (
                                                            <div>
                                                                <h4 className="mb-2 flex items-center gap-2 font-semibold text-blue-800">
                                                                    📋 Additional Details:
                                                                </h4>
                                                                <div className="mt-2 rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-600 shadow-sm">
                                                                    <div className="space-y-2">
                                                                        {Object.entries(notification.data).map(([key, value]) => (
                                                                            <div
                                                                                key={key}
                                                                                className="flex items-center justify-between border-b border-gray-100 pb-2 last:border-b-0"
                                                                            >
                                                                                <span className="font-medium text-gray-700 capitalize">
                                                                                    {key.replace(/_/g, ' ')}:
                                                                                </span>
                                                                                <span className="text-gray-600">
                                                                                    {typeof value === 'string' && value.includes('@') ? (
                                                                                        <span className="text-blue-600">{value}</span>
                                                                                    ) : typeof value === 'string' && value.includes('/') ? (
                                                                                        <span className="font-medium text-green-600">{value}</span>
                                                                                    ) : typeof value === 'string' &&
                                                                                      ['approved', 'rejected', 'pending'].includes(
                                                                                          value.toLowerCase(),
                                                                                      ) ? (
                                                                                        <Badge
                                                                                            className={
                                                                                                value.toLowerCase() === 'approved'
                                                                                                    ? 'bg-green-100 text-green-700'
                                                                                                    : value.toLowerCase() === 'rejected'
                                                                                                      ? 'bg-red-100 text-red-700'
                                                                                                      : 'bg-yellow-100 text-yellow-700'
                                                                                            }
                                                                                        >
                                                                                            {value}
                                                                                        </Badge>
                                                                                    ) : (
                                                                                        <span className="font-medium">{String(value)}</span>
                                                                                    )}
                                                                                </span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Email Footer */}
                                            <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                                                <div className="flex items-center gap-2">
                                                    <Badge
                                                        className={
                                                            notification.getTypeColor ? notification.getTypeColor() : 'bg-gray-100 text-gray-600'
                                                        }
                                                    >
                                                        {notification.type.replace('_', ' ')}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center gap-1">{getNotificationActions(notification)}</div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))
                            ) : (
                                <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                                    <CardContent className="p-12 text-center">
                                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                                            <Bell className="h-8 w-8" />
                                        </div>
                                        <h3 className="mb-2 text-lg font-semibold text-gray-800">No notifications found</h3>
                                        <p className="text-gray-600">You're all caught up! Check back later for new updates.</p>
                                    </CardContent>
                                </Card>
                            )}
                        </div>

                        {/* Pagination */}
                        {notifications.links && notifications.links.length > 0 && (
                            <div className="mt-6 flex flex-wrap items-center gap-2">
                                {notifications.links.map((link: any, i: number) => (
                                    <Link
                                        key={i}
                                        href={link.url || '#'}
                                        className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                                            link.active
                                                ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg'
                                                : 'bg-white text-gray-700 shadow-sm hover:bg-gray-50'
                                        } ${!link.url ? 'pointer-events-none opacity-50' : ''}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}




