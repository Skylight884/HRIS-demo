import AppLayout from '@/layouts/app-layout';
import { Head, router, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowLeft,
    Building,
    Calendar,
    CheckSquare2,
    Clock,
    Download,
    Edit,
    Flag,
    MessageSquare,
    Paperclip,
    Send,
    Tag,
    Trash2,
    Upload,
} from 'lucide-react';
import React, { useState } from 'react';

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
    comments: {
        id: number;
        content: string;
        user: {
            id: number;
            name: string;
        };
        created_at: string;
        is_urgent: boolean;
    }[];
    attachments: {
        id: number;
        file_name: string;
        file_path: string;
        file_size: number;
        mime_type: string;
        user: {
            id: number;
            name: string;
        };
        created_at: string;
    }[];
    userPriorities: {
        id: number;
        user_id: number;
        priority_index: number;
    }[];
}

interface PageProps {
    task: Task;
    myEmployee: any;
    auth: any;
}

export default function TaskShow() {
    const { task, myEmployee, auth } = usePage().props as unknown as PageProps;
    const userRole = auth?.user?.role;
    const userId = auth?.user?.id;

    const [newComment, setNewComment] = useState('');
    const [isUrgent, setIsUrgent] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);

    // Get user's personal priority for this task
    const userPriority = task.userPriorities?.find((up) => up.user_id === userId);
    const userPriorityIndex = userPriority ? userPriority.priority_index : null;

    const handleAddComment = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        router.post(
            `/tasks/${task.id}/comments`,
            {
                content: newComment,
                is_urgent: isUrgent,
            },
            {
                onSuccess: () => {
                    setNewComment('');
                    setIsUrgent(false);
                },
            },
        );
    };

    const handleDeleteTask = () => {
        router.delete(`/tasks/${task.id}`, {
            onSuccess: () => {
                setShowDeleteModal(false);
            },
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleFileUpload = () => {
        if (!selectedFile) return;

        const formData = new FormData();
        formData.append('file', selectedFile);

        setUploading(true);
        router.post(`/tasks/${task.id}/upload`, formData, {
            onSuccess: () => {
                setSelectedFile(null);
                setUploading(false);
            },
            onError: () => {
                setUploading(false);
            },
        });
    };

    const handleSetUserPriority = (priorityIndex: number) => {
        router.put(
            `/tasks/${task.id}`,
            {
                user_priority_index: priorityIndex,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed':
                return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
            case 'in_progress':
                return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
            case 'pending':
                return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
            default:
                return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'urgent':
                return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
            case 'high':
                return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400';
            case 'medium':
                return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
            default:
                return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const getUserPriorityColor = (priorityIndex: number | null) => {
        if (!priorityIndex) return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';

        switch (priorityIndex) {
            case 1: // Highest
                return 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400';
            case 2:
                return 'text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400';
            case 3:
                return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 4:
                return 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400';
            case 5: // Lowest
                return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
            default:
                return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300';
        }
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const canEditTask = task?.assigned_by_id === userId || ['admin', 'hr', 'director'].includes(userRole || '');
    const canDeleteTask = task?.assigned_by_id === userId || ['admin', 'hr', 'director'].includes(userRole || '');

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: task?.title || 'Task Details', href: `/tasks/${task?.id || ''}` },
    ];

    // Ensure task data exists
    if (!task) {
        return (
            <AppLayout breadcrumbs={[]}>
                <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                    <div className="container mx-auto px-4 py-8">
                        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-xl dark:border-gray-700 dark:bg-gray-800">
                            <AlertTriangle className="mx-auto mb-4 h-16 w-16 text-yellow-500" />
                            <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Task Not Found</h2>
                            <p className="mb-6 text-gray-600 dark:text-gray-400">
                                The requested task could not be found or you don't have permission to view it.
                            </p>
                            <a
                                href="/tasks"
                                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 font-medium text-white transition-all duration-200 hover:shadow-lg"
                            >
                                <ArrowLeft className="h-5 w-5" />
                                Back to Tasks
                            </a>
                        </div>
                    </div>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Task: ${task.title || 'Task Details'} - HRIS Rumah Sakit Mata`} />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="mb-6 flex items-center justify-between">
                            <a
                                href="/tasks"
                                className="flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                            >
                                <ArrowLeft className="h-5 w-5" />
                                <span>Back to Tasks</span>
                            </a>

                            <div className="flex gap-2">
                                {canEditTask && (
                                    <a
                                        href={`/tasks/${task.id}/edit`}
                                        className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
                                    >
                                        <Edit className="h-4 w-4" />
                                        <span>Edit</span>
                                    </a>
                                )}
                                {canDeleteTask && (
                                    <button
                                        onClick={() => setShowDeleteModal(true)}
                                        className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-red-600 transition-colors hover:bg-red-100 dark:border-red-800 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                        <span>Delete</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800">
                            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                                <div className="flex-1">
                                    <div className="mb-4 flex flex-wrap items-center gap-3">
                                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{task.title || 'Untitled Task'}</h1>
                                        <span className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(task.status || 'pending')}`}>
                                            {(task.status || 'pending').replace('_', ' ')}
                                        </span>
                                        <span className={`rounded-full px-3 py-1 text-sm font-medium ${getPriorityColor(task.priority || 'medium')}`}>
                                            Assigner: {task.priority || 'medium'}
                                        </span>
                                        {userPriorityIndex && (
                                            <span className={`rounded-full px-3 py-1 text-sm font-medium ${getUserPriorityColor(userPriorityIndex)}`}>
                                                Your: {['Highest', 'High', 'Medium', 'Low', 'Lowest'][userPriorityIndex - 1]}
                                            </span>
                                        )}
                                    </div>

                                    <p className="mb-6 text-gray-700 dark:text-gray-300">
                                        {task.description || 'No description provided for this task.'}
                                    </p>

                                    {task.tags && task.tags.length > 0 && (
                                        <div className="mb-6 flex flex-wrap gap-2">
                                            {task.tags.map((tag, index) => (
                                                <span
                                                    key={index}
                                                    className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                                >
                                                    <Tag className="h-3 w-3" />
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-sm font-bold text-white">
                                                    {((task.assignedBy && task.assignedBy.name) || 'S')[0].toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Assigned by</p>
                                                    <p className="font-medium text-gray-900 dark:text-white">
                                                        {(task.assignedBy && task.assignedBy.name) || 'Unassigned'}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-sm font-bold text-white">
                                                    {((task.assignedTo && task.assignedTo.name) || 'U')[0].toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Assigned to</p>
                                                    <p className="font-medium text-gray-900 dark:text-white">
                                                        {(task.assignedTo && task.assignedTo.name) || 'Not assigned'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3">
                                                <Building className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                                                <div>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Department</p>
                                                    <p className="font-medium text-gray-900 dark:text-white">{task.department || 'Not assigned'}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <Calendar className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                                                <div>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Due Date</p>
                                                    <p className="font-medium text-gray-900 dark:text-white">
                                                        {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No due date'}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <Clock className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                                                <div>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">Created</p>
                                                    <p className="font-medium text-gray-900 dark:text-white">
                                                        {task.created_at ? new Date(task.created_at).toLocaleDateString() : 'Unknown date'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="lg:w-80">
                                    <div className="mb-6 rounded-xl bg-gray-50 p-4 dark:bg-gray-700/30">
                                        <div className="mb-2 flex items-center justify-between">
                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progress</span>
                                            <span className="text-sm font-bold text-gray-900 dark:text-white">{task.progress || 0}%</span>
                                        </div>
                                        <div className="h-2 w-full rounded-full bg-gray-200">
                                            <div
                                                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-green-500"
                                                style={{ width: `${task.progress || 0}%` }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2 font-medium text-white transition-all duration-200 hover:shadow-lg">
                                            <CheckSquare2 className="h-4 w-4" />
                                            Mark as Complete
                                        </button>
                                        <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
                                            <AlertTriangle className="h-4 w-4" />
                                            Request Extension
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Comments Section */}
                        <div className="lg:col-span-2">
                            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800">
                                <div className="mb-6 flex items-center gap-3">
                                    <MessageSquare className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Comments ({task.comments?.length || 0})</h2>
                                </div>

                                {/* Add Comment Form */}
                                <form onSubmit={handleAddComment} className="mb-6">
                                    <div className="mb-4">
                                        <textarea
                                            value={newComment}
                                            onChange={(e) => setNewComment(e.target.value)}
                                            placeholder="Add a comment..."
                                            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                            rows={3}
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <label className="flex cursor-pointer items-center gap-2">
                                            <input
                                                type="checkbox"
                                                checked={isUrgent}
                                                onChange={(e) => setIsUrgent(e.target.checked)}
                                                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="flex items-center gap-1 text-sm text-gray-700 dark:text-gray-300">
                                                <AlertTriangle className="h-4 w-4 text-orange-500" />
                                                Urgent comment
                                            </span>
                                        </label>
                                        <button
                                            type="submit"
                                            disabled={!newComment.trim()}
                                            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2 font-medium text-white transition-all duration-200 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            <Send className="h-4 w-4" />
                                            Post Comment
                                        </button>
                                    </div>
                                </form>

                                {/* Comments List */}
                                <div className="space-y-6">
                                    {task.comments && task.comments.length === 0 ? (
                                        <div className="py-8 text-center">
                                            <MessageSquare className="mx-auto mb-4 h-12 w-12 text-gray-400" />
                                            <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">No comments yet</h3>
                                            <p className="text-gray-600 dark:text-gray-400">Be the first to add a comment to this task.</p>
                                        </div>
                                    ) : (
                                        (task.comments || []).map((comment) => (
                                            <div
                                                key={comment.id}
                                                className={`rounded-xl border p-4 ${
                                                    comment.is_urgent
                                                        ? 'border-red-200 bg-red-50/50 dark:border-red-800 dark:bg-red-900/10'
                                                        : 'border-gray-100 bg-gray-50/50 dark:border-gray-700 dark:bg-gray-700/30'
                                                }`}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-xs font-bold text-white">
                                                        {comment.user?.name?.charAt(0) || 'U'}
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="mb-1 flex items-center justify-between">
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-medium text-gray-900 dark:text-white">
                                                                    {(comment.user && comment.user.name) || 'System User'}
                                                                </span>
                                                                {comment.is_urgent && (
                                                                    <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900/30 dark:text-red-400">
                                                                        <AlertTriangle className="h-3 w-3" />
                                                                        Urgent
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                                                {comment.created_at
                                                                    ? new Date(comment.created_at).toLocaleDateString()
                                                                    : 'Unknown date'}
                                                            </span>
                                                        </div>
                                                        <p className="text-gray-700 dark:text-gray-300">
                                                            {comment.content || 'No content provided for this comment.'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Activity & Attachments */}
                        <div className="space-y-8">
                            {/* Priority Settings */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Priority Settings</h3>

                                {/* Original Priority */}
                                <div className="mb-4">
                                    <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">Assigner's Priority</p>
                                    <span
                                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium ${getPriorityColor(task.priority)}`}
                                    >
                                        <Flag className="h-4 w-4" />
                                        {task.priority?.charAt(0).toUpperCase() + task.priority?.slice(1) || 'Medium'}
                                    </span>
                                </div>

                                {/* Your Priority */}
                                <div>
                                    <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">Your Personal Priority</p>
                                    <div className="grid grid-cols-5 gap-1">
                                        {[1, 2, 3, 4, 5].map((index) => (
                                            <button
                                                key={index}
                                                type="button"
                                                onClick={() => handleSetUserPriority(index)}
                                                className={`rounded-lg px-2 py-2 text-xs font-medium transition-colors ${
                                                    userPriorityIndex === index
                                                        ? getUserPriorityColor(index)
                                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                                                }`}
                                                title={['Highest', 'High', 'Medium', 'Low', 'Lowest'][index - 1]}
                                            >
                                                {index}
                                            </button>
                                        ))}
                                    </div>
                                    {userPriorityIndex && (
                                        <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                                            Your priority: {['Highest', 'High', 'Medium', 'Low', 'Lowest'][userPriorityIndex - 1]}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Attachments */}
                            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800">
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Paperclip className="h-6 w-6 text-gray-600 dark:text-gray-400" />
                                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Attachments</h2>
                                    </div>
                                </div>

                                {/* File Upload */}
                                <div className="mb-6">
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="file"
                                            onChange={handleFileChange}
                                            className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                        />
                                        <button
                                            onClick={handleFileUpload}
                                            disabled={!selectedFile || uploading}
                                            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-green-600 px-3 py-2 text-sm font-medium text-white transition-all duration-200 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {uploading ? (
                                                <>
                                                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                                    Uploading...
                                                </>
                                            ) : (
                                                <>
                                                    <Upload className="h-4 w-4" />
                                                    Upload
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Attachment List */}
                                {task.attachments && task.attachments.length > 0 ? (
                                    <div className="space-y-3">
                                        {task.attachments.map((attachment) => (
                                            <div
                                                key={attachment.id}
                                                className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-700"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                                                        <Paperclip className="h-5 w-5" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900 dark:text-white">{attachment.file_name}</p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                                            {formatFileSize(attachment.file_size)} • {attachment.user?.name || 'Unknown user'}
                                                        </p>
                                                    </div>
                                                </div>
                                                <a
                                                    href={`/storage/${attachment.file_path}`}
                                                    download={attachment.file_name}
                                                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
                                                >
                                                    <Download className="h-4 w-4" />
                                                </a>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="py-8 text-center">
                                        <Paperclip className="mx-auto mb-4 h-12 w-12 text-gray-400" />
                                        <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">No attachments</h3>
                                        <p className="text-gray-600 dark:text-gray-400">No files have been attached to this task.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl dark:bg-gray-800">
                        <div className="border-b border-gray-200 p-6 dark:border-gray-700">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
                                    <Trash2 className="h-5 w-5 text-red-600 dark:text-red-400" />
                                </div>
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Delete Task</h2>
                            </div>
                        </div>

                        <div className="p-6">
                            <p className="mb-6 text-gray-700 dark:text-gray-300">
                                Are you sure you want to delete the task "<strong>{task.title || 'Untitled Task'}</strong>"? This action cannot be
                                undone.
                            </p>

                            <div className="flex justify-end gap-3">
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDeleteTask}
                                    className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition-colors hover:bg-red-700"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
