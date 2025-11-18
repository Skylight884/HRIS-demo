import AppLayout from '@/layouts/app-layout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft, CheckCircle, Flag, Plus, Tag, Target, X } from 'lucide-react';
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
}

interface Employee {
    id: number;
    name: string;
    department: string;
    email: string;
}

interface PageProps {
    task: Task;
    myEmployee: any;
    auth: any;
}

export default function TaskEmployeeEdit() {
    const { task, myEmployee, auth } = usePage().props as unknown as PageProps;
    const userRole = auth?.user?.role;
    const userId = auth?.user?.id;

    const [status, setStatus] = useState(task.status);
    const [progress, setProgress] = useState(task.progress.toString());
    const [tags, setTags] = useState<string[]>(task.tags || []);
    const [newTag, setNewTag] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleAddTag = () => {
        if (newTag.trim() && !tags.includes(newTag.trim()) && tags.length < 5) {
            setTags([...tags, newTag.trim()]);
            setNewTag('');
        }
    };

    const handleRemoveTag = (tagToRemove: string) => {
        setTags(tags.filter((tag) => tag !== tagToRemove));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const formData = {
            status,
            progress: parseInt(progress),
            tags,
        };

        router.put(`/tasks/${task.id}`, formData, {
            onError: (errors) => {
                setErrors(errors);
            },
        });
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: task.title, href: `/tasks/${task.id}` },
        { title: 'Update Progress', href: `/tasks/${task.id}/employee-edit` },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Update Task Progress: ${task.title} - HRIS Rumah Sakit Mata`} />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="mb-6 flex items-center gap-4">
                            <Link
                                href={`/tasks/${task.id}`}
                                className="flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                            >
                                <ArrowLeft className="h-5 w-5" />
                                <span>Back to Task</span>
                            </Link>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-green-500 shadow-lg">
                                    <Target className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Update Task Progress</h1>
                                    <p className="text-gray-600 dark:text-gray-400">Update your progress for "{task.title}"</p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-8 space-y-6">
                                    {/* Task Information (Read-only) */}
                                    <div className="grid grid-cols-1 gap-6 rounded-xl bg-gray-50 p-4 md:grid-cols-2 dark:bg-gray-700/30">
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Task Title</p>
                                            <p className="font-medium text-gray-900 dark:text-white">{task.title}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Assigned By</p>
                                            <p className="font-medium text-gray-900 dark:text-white">{task.assignedBy?.name || 'System'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Due Date</p>
                                            <p className="font-medium text-gray-900 dark:text-white">
                                                {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No due date'}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Priority</p>
                                            <span
                                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                    task.priority === 'urgent'
                                                        ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                                        : task.priority === 'high'
                                                          ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
                                                          : task.priority === 'medium'
                                                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                                                            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                                                }`}
                                            >
                                                <Flag className="h-3 w-3" />
                                                {task.priority?.charAt(0).toUpperCase() + task.priority?.slice(1) || 'Medium'}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Status */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Status *</label>
                                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                            {['pending', 'in_progress', 'completed'].map((statusOption) => (
                                                <label
                                                    key={statusOption}
                                                    className={`flex cursor-pointer items-center justify-center rounded-xl border px-4 py-3 transition-all ${
                                                        status === statusOption
                                                            ? statusOption === 'completed'
                                                                ? 'border-green-500 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                                : statusOption === 'in_progress'
                                                                  ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                                  : 'border-yellow-500 bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                            : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                                                    }`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name="status"
                                                        value={statusOption}
                                                        checked={status === statusOption}
                                                        onChange={(e) => setStatus(e.target.value)}
                                                        className="sr-only"
                                                    />
                                                    <span className="font-medium">
                                                        {statusOption.replace('_', ' ').charAt(0).toUpperCase() +
                                                            statusOption.replace('_', ' ').slice(1)}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                        {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status}</p>}
                                    </div>

                                    {/* Progress */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Progress ({progress}%)
                                        </label>
                                        <div className="space-y-2">
                                            <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={progress}
                                                onChange={(e) => setProgress(e.target.value)}
                                                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 dark:bg-gray-700"
                                            />
                                            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                                                <span>0%</span>
                                                <span>25%</span>
                                                <span>50%</span>
                                                <span>75%</span>
                                                <span>100%</span>
                                            </div>
                                        </div>
                                        {errors.progress && <p className="mt-1 text-sm text-red-600">{errors.progress}</p>}
                                    </div>

                                    {/* Tags */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Tags</label>
                                        <div className="mb-3 flex flex-wrap gap-2">
                                            {tags.map((tag, index) => (
                                                <span
                                                    key={index}
                                                    className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                                >
                                                    <Tag className="h-3 w-3" />
                                                    {tag}
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRemoveTag(tag)}
                                                        className="rounded-full p-0.5 hover:bg-blue-200 dark:hover:bg-blue-800"
                                                    >
                                                        <X className="h-3 w-3" />
                                                    </button>
                                                </span>
                                            ))}
                                        </div>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={newTag}
                                                onChange={(e) => setNewTag(e.target.value)}
                                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                                                className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-2 text-gray-900 placeholder-gray-500 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                                placeholder="Add a tag..."
                                            />
                                            <button
                                                type="button"
                                                onClick={handleAddTag}
                                                className="rounded-xl bg-gray-100 px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                                            >
                                                <Plus className="h-4 w-4" />
                                            </button>
                                        </div>
                                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Add up to 5 tags to categorize your task</p>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex justify-end gap-3">
                                    <Link
                                        href={`/tasks/${task.id}`}
                                        className="rounded-xl border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 font-medium text-white transition-all duration-200 hover:shadow-xl"
                                    >
                                        <CheckCircle className="h-5 w-5" />
                                        Update Progress
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
