import React, { useState } from 'react';
import { Head, usePage, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import {
    Calendar,
    Clock,
    User,
    Building,
    Flag,
    Paperclip,
    MessageSquare,
    CheckSquare2,
    Edit,
    Trash2,
    ArrowLeft,
    Send,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Users,
    Tag,
    Plus,
    FileText,
    X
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
    departments: string[];
    employees: Employee[];
    myEmployee: any;
    auth: any;
}

export default function TaskEdit() {
    const { task, departments, employees, myEmployee, auth } = usePage().props as unknown as PageProps;
    const userRole = auth?.user?.role;
    const userId = auth?.user?.id;

    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description);
    const [status, setStatus] = useState(task.status);
    const [priority, setPriority] = useState(task.priority);
    const [assignedToId, setAssignedToId] = useState(task.assigned_to_id.toString());
    const [department, setDepartment] = useState(task.department);
    const [dueDate, setDueDate] = useState(task.due_date);
    const [startDate, setStartDate] = useState(task.start_date);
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
        setTags(tags.filter(tag => tag !== tagToRemove));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const formData = {
            title,
            description,
            status,
            priority,
            assigned_to_id: parseInt(assignedToId),
            department,
            due_date: dueDate,
            start_date: startDate,
            progress: parseInt(progress),
            tags
        };

        router.put(`/tasks/${task.id}`, formData, {
            onError: (errors) => {
                setErrors(errors);
            }
        });
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: task.title, href: `/tasks/${task.id}` },
        { title: 'Edit', href: `/tasks/${task.id}/edit` }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Task: ${task.title} - HRIS Rumah Sakit Mata`} />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center gap-4 mb-6">
                            <Link 
                                href={`/tasks/${task.id}`} 
                                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                            >
                                <ArrowLeft className="h-5 w-5" />
                                <span>Back to Task</span>
                            </Link>
                        </div>
                        
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                    <Edit className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                                        Edit Task
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Update the details for "{task.title}"
                                    </p>
                                </div>
                            </div>
                            
                            <form onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                                    {/* Left Column */}
                                    <div className="space-y-6">
                                        {/* Title */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Task Title *
                                            </label>
                                            <input
                                                type="text"
                                                value={title}
                                                onChange={(e) => setTitle(e.target.value)}
                                                className={`w-full rounded-xl border ${
                                                    errors.title ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                                                } bg-white dark:bg-gray-800 px-4 py-3 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                                                placeholder="Enter task title..."
                                            />
                                            {errors.title && (
                                                <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                                            )}
                                        </div>
                                        
                                        {/* Description */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Description
                                            </label>
                                            <textarea
                                                value={description}
                                                onChange={(e) => setDescription(e.target.value)}
                                                className={`w-full rounded-xl border ${
                                                    errors.description ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                                                } bg-white dark:bg-gray-800 px-4 py-3 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                                                placeholder="Enter task description..."
                                                rows={4}
                                            />
                                            {errors.description && (
                                                <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                                            )}
                                        </div>
                                        
                                        {/* Tags */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Tags
                                            </label>
                                            <div className="flex gap-2 mb-2">
                                                <input
                                                    type="text"
                                                    value={newTag}
                                                    onChange={(e) => setNewTag(e.target.value)}
                                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                                                    className="flex-1 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    placeholder="Add a tag..."
                                                />
                                                <button
                                                    type="button"
                                                    onClick={handleAddTag}
                                                    className="px-4 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200"
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </button>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {tags.map((tag, index) => (
                                                    <span 
                                                        key={index} 
                                                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                                    >
                                                        {tag}
                                                        <button
                                                            type="button"
                                                            onClick={() => handleRemoveTag(tag)}
                                                            className="text-blue-600 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-100"
                                                        >
                                                            <X className="h-4 w-4" />
                                                        </button>
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Right Column */}
                                    <div className="space-y-6">
                                        {/* Status */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Status *
                                            </label>
                                            <select
                                                value={status}
                                                onChange={(e) => setStatus(e.target.value)}
                                                className={`w-full rounded-xl border ${
                                                    errors.status ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                                                } bg-white dark:bg-gray-800 px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="in_progress">In Progress</option>
                                                <option value="completed">Completed</option>
                                                <option value="cancelled">Cancelled</option>
                                            </select>
                                            {errors.status && (
                                                <p className="mt-1 text-sm text-red-600">{errors.status}</p>
                                            )}
                                        </div>
                                        
                                        {/* Priority */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Priority *
                                            </label>
                                            <select
                                                value={priority}
                                                onChange={(e) => setPriority(e.target.value)}
                                                className={`w-full rounded-xl border ${
                                                    errors.priority ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                                                } bg-white dark:bg-gray-800 px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                                            >
                                                <option value="low">Low</option>
                                                <option value="medium">Medium</option>
                                                <option value="high">High</option>
                                                <option value="urgent">Urgent</option>
                                            </select>
                                            {errors.priority && (
                                                <p className="mt-1 text-sm text-red-600">{errors.priority}</p>
                                            )}
                                        </div>
                                        
                                        {/* Progress */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Progress ({progress}%)
                                            </label>
                                            <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={progress}
                                                onChange={(e) => setProgress(e.target.value)}
                                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                                            />
                                            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                <span>0%</span>
                                                <span>100%</span>
                                            </div>
                                        </div>
                                        
                                        {/* Assigned To */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Assign To *
                                            </label>
                                            <select
                                                value={assignedToId}
                                                onChange={(e) => setAssignedToId(e.target.value)}
                                                className={`w-full rounded-xl border ${
                                                    errors.assigned_to_id ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                                                } bg-white dark:bg-gray-800 px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                                            >
                                                <option value="">Select assignee</option>
                                                {employees.map((employee) => (
                                                    <option key={employee.id} value={employee.id}>
                                                        {employee.name} ({employee.department})
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.assigned_to_id && (
                                                <p className="mt-1 text-sm text-red-600">{errors.assigned_to_id}</p>
                                            )}
                                        </div>
                                        
                                        {/* Department */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Department
                                            </label>
                                            <select
                                                value={department}
                                                onChange={(e) => setDepartment(e.target.value)}
                                                className={`w-full rounded-xl border ${
                                                    errors.department ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                                                } bg-white dark:bg-gray-800 px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                                            >
                                                <option value="">Select department</option>
                                                {departments.map((dept) => (
                                                    <option key={dept} value={dept}>
                                                        {dept}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.department && (
                                                <p className="mt-1 text-sm text-red-600">{errors.department}</p>
                                            )}
                                        </div>
                                        
                                        {/* Dates */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                    Start Date
                                                </label>
                                                <input
                                                    type="date"
                                                    value={startDate}
                                                    onChange={(e) => setStartDate(e.target.value)}
                                                    className={`w-full rounded-xl border ${
                                                        errors.start_date ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                                                    } bg-white dark:bg-gray-800 px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                                                />
                                                {errors.start_date && (
                                                    <p className="mt-1 text-sm text-red-600">{errors.start_date}</p>
                                                )}
                                            </div>
                                            
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                    Due Date
                                                </label>
                                                <input
                                                    type="date"
                                                    value={dueDate}
                                                    onChange={(e) => setDueDate(e.target.value)}
                                                    className={`w-full rounded-xl border ${
                                                        errors.due_date ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                                                    } bg-white dark:bg-gray-800 px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                                                />
                                                {errors.due_date && (
                                                    <p className="mt-1 text-sm text-red-600">{errors.due_date}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Form Actions */}
                                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
                                    <Link
                                        href={`/tasks/${task.id}`}
                                        className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                                    >
                                        Update Task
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