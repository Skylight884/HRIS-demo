import React, { useState, useEffect } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import {
    CheckSquare2, 
    Calendar, 
    Users,
    Building,
    AlertTriangle,
    Clock,
    Flag,
    ArrowLeft,
    Save,
    X,
    Plus,
    Target,
    User
} from 'lucide-react';

interface TaskFormErrors {
    title?: string;
    description?: string;
    due_date?: string;
    priority?: string;
    [key: string]: string | undefined;
}

export default function CreateSelfTask() {
    const { departments, myEmployee, auth, template } = usePage().props as any;
    const userRole = auth?.user?.role;
    const userId = auth?.user?.id;

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'medium',
        assigned_to_id: userId, // Self-assigned by default
        department: myEmployee?.department || '',
        due_date: '',
        start_date: '',
        tags: [] as string[]
    });

    const [errors, setErrors] = useState<TaskFormErrors>({});

    // Pre-fill form with template data if available
    useEffect(() => {
        if (template) {
            setFormData(prev => ({
                ...prev,
                title: template.name || '',
                description: template.description || '',
                priority: template.priority || 'medium',
                department: template.department || myEmployee?.department || '',
            }));
        }
    }, [template, myEmployee]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Basic validation
        const newErrors: TaskFormErrors = {};
        if (!formData.title) newErrors.title = 'Task title is required';
        if (!formData.description) newErrors.description = 'Description is required';
        if (!formData.due_date) newErrors.due_date = 'Due date is required';
        
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Submit form to backend (with self-assigned flag)
        router.post('/tasks', {
            title: formData.title,
            description: formData.description,
            priority: formData.priority,
            assigned_to_id: formData.assigned_to_id,
            department: formData.department,
            due_date: formData.due_date,
            start_date: formData.start_date,
            tags: formData.tags
        });
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'urgent': return 'from-red-500 to-pink-500';
            case 'high': return 'from-orange-500 to-red-500';
            case 'medium': return 'from-blue-500 to-purple-500';
            case 'low': return 'from-gray-500 to-slate-500';
            default: return 'from-blue-500 to-purple-500';
        }
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Create Self Task', href: '/tasks/create/self' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Self Task - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                {/* Animated Background */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-cyan-500/5 to-green-500/5"></div>
                
                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-blue-500 via-cyan-500 to-green-500 flex items-center justify-center shadow-xl">
                                <User className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-green-600 bg-clip-text text-transparent">
                                    Create Self Task
                                </h1>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                    Create tasks for yourself to track your personal goals and responsibilities
                                </p>
                                {template && (
                                    <p className="text-sm text-blue-600 dark:text-blue-400 mt-2">
                                        Creating task from template: {template.name}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="max-w-4xl mx-auto">
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Basic Information */}
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-8 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                    <Target className="h-6 w-6 text-blue-500" />
                                    Task Information
                                </h2>
                                
                                <div className="grid gap-6 md:grid-cols-2">
                                    {/* Task Title */}
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Task Title *
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.title}
                                            onChange={(e) => handleInputChange('title', e.target.value)}
                                            className={`w-full rounded-xl border ${errors.title ? 'border-red-300' : 'border-gray-300'} bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500`}
                                            placeholder="Enter task title..."
                                        />
                                        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                                    </div>

                                    {/* Description */}
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Description *
                                        </label>
                                        <textarea
                                            value={formData.description}
                                            onChange={(e) => handleInputChange('description', e.target.value)}
                                            rows={4}
                                            className={`w-full rounded-xl border ${errors.description ? 'border-red-300' : 'border-gray-300'} bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500`}
                                            placeholder="Describe the task in detail..."
                                        />
                                        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                                    </div>

                                    {/* Priority */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Priority
                                        </label>
                                        <select
                                            value={formData.priority}
                                            onChange={(e) => handleInputChange('priority', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                        >
                                            <option value="low">Low Priority</option>
                                            <option value="medium">Medium Priority</option>
                                            <option value="high">High Priority</option>
                                            <option value="urgent">Urgent</option>
                                        </select>
                                    </div>

                                    {/* Department */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Department
                                        </label>
                                        <select
                                            value={formData.department}
                                            onChange={(e) => handleInputChange('department', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                        >
                                            <option value="">Select Department</option>
                                            {departments && departments.map((dept: string) => (
                                                <option key={dept} value={dept}>{dept}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Due Date */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Due Date *
                                        </label>
                                        <input
                                            type="date"
                                            value={formData.due_date}
                                            onChange={(e) => handleInputChange('due_date', e.target.value)}
                                            className={`w-full rounded-xl border ${errors.due_date ? 'border-red-300' : 'border-gray-300'} bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500`}
                                        />
                                        {errors.due_date && <p className="mt-1 text-sm text-red-600">{errors.due_date}</p>}
                                    </div>

                                    {/* Start Date */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Start Date
                                        </label>
                                        <input
                                            type="date"
                                            value={formData.start_date}
                                            onChange={(e) => handleInputChange('start_date', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex justify-between items-center">
                                <a 
                                    href="/tasks" 
                                    className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition-all duration-200 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    <ArrowLeft className="h-5 w-5" />
                                    Back to Tasks
                                </a>
                                
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 font-medium text-white transition-all duration-200 hover:shadow-xl"
                                >
                                    <Save className="h-5 w-5" />
                                    Create Task
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}