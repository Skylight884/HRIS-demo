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
    assigned_to_id?: string;
    department?: string;
    priority?: string;
    [key: string]: string | undefined;
}

export default function CreateTask() {
    const { departments, employees, myEmployee, auth, template } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'medium',
        assigned_to_id: '',
        department: '',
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
                department: template.department || '',
                // We don't pre-fill assigned_to_id as it should be selected by the user
            }));
        }
    }, [template]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Basic validation
        const newErrors: TaskFormErrors = {};
        if (!formData.title) newErrors.title = 'Task title is required';
        if (!formData.description) newErrors.description = 'Description is required';
        if (!formData.assigned_to_id) newErrors.assigned_to_id = 'Please select an assignee';
        if (!formData.due_date) newErrors.due_date = 'Due date is required';
        
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Submit form to backend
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
        { title: 'Create Task', href: '/tasks/create' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create New Task - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                {/* Animated Background */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-cyan-500/5 to-green-500/5"></div>
                
                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-blue-500 via-cyan-500 to-green-500 flex items-center justify-center shadow-xl">
                                <Plus className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-green-600 bg-clip-text text-transparent">
                                    Create New Task
                                </h1>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                    Assign tasks and track progress across your team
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

                                    {/* Due Date */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Due Date *
                                        </label>
                                        <input
                                            type="date"
                                            value={formData.due_date}
                                            onChange={(e) => handleInputChange('due_date', e.target.value)}
                                            min={new Date().toISOString().split('T')[0]}
                                            className={`w-full rounded-xl border ${errors.due_date ? 'border-red-300' : 'border-gray-300'} bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500`}
                                        />
                                        {errors.due_date && <p className="mt-1 text-sm text-red-600">{errors.due_date}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Assignment */}
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-8 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                    <Users className="h-6 w-6 text-green-500" />
                                    Assignment Details
                                </h2>
                                
                                <div className="grid gap-6 md:grid-cols-2">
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
                                            <option value="">All Departments</option>
                                            {departments?.map((dept: string) => (
                                                <option key={dept} value={dept}>{dept}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Assign To */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Assign To *
                                        </label>
                                        <select
                                            value={formData.assigned_to_id}
                                            onChange={(e) => handleInputChange('assigned_to_id', e.target.value)}
                                            className={`w-full rounded-xl border ${errors.assigned_to_id ? 'border-red-300' : 'border-gray-300'} bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500`}
                                        >
                                            <option value="">Select Employee</option>
                                            {employees?.map((emp: any) => (
                                                <option key={emp.id} value={emp.id}>
                                                    {emp.name} {emp.department ? `- ${emp.department}` : ''}
                                                </option>
                                            ))}
                                        </select>
                                        {errors.assigned_to_id && <p className="mt-1 text-sm text-red-600">{errors.assigned_to_id}</p>}
                                    </div>
                                </div>

                                {/* Preview */}
                                {formData.title && formData.priority && (
                                    <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/20">
                                        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Preview:</h4>
                                        <div className="flex items-center gap-3">
                                            <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${getPriorityColor(formData.priority)}`}></div>
                                            <span className="font-medium text-gray-900 dark:text-white">{formData.title}</span>
                                            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${
                                                formData.priority === 'urgent' ? 'bg-red-100 text-red-700' :
                                                formData.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                                                formData.priority === 'medium' ? 'bg-blue-100 text-blue-700' :
                                                'bg-gray-100 text-gray-700'
                                            }`}>
                                                <Flag className="h-3 w-3" />
                                                {formData.priority.toUpperCase()}
                                            </span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex items-center justify-between">
                                <button
                                    type="button"
                                    onClick={() => router.get('/tasks')}
                                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white/70 px-6 py-3 text-sm font-semibold text-gray-700 backdrop-blur-sm transition hover:bg-white dark:border-gray-600 dark:bg-gray-800/70 dark:text-gray-300"
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                    Back to Tasks
                                </button>

                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => router.get('/tasks')}
                                        className="inline-flex items-center gap-2 rounded-xl border border-red-300 bg-white/70 px-6 py-3 text-sm font-semibold text-red-700 backdrop-blur-sm transition hover:bg-white dark:border-red-600 dark:bg-gray-800/70 dark:text-red-400"
                                    >
                                        <X className="h-4 w-4" />
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                                    >
                                        <Save className="h-4 w-4" />
                                        Create Task
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}