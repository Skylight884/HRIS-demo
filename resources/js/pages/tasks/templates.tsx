import React, { useState, useEffect } from 'react';
import { Head, usePage, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import {
    FileText,
    Plus,
    Search,
    Filter,
    Edit,
    Trash2,
    Copy,
    Calendar,
    Users,
    Building,
    Clock,
    Download,
    Upload,
    Eye
} from 'lucide-react';

interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    role: string;
}

interface Template {
    id: number;
    name: string;
    description: string;
    category: string;
    created_by: User | string; // Can be either a User object or a string
    created_at: string;
    used_count: number;
}

export default function TaskTemplates() {
    const { templates, myEmployee, auth, flash, editingTemplate } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const [templateToDelete, setTemplateToDelete] = useState<number | null>(null);
    
    // Template form state
    const [templateForm, setTemplateForm] = useState({
        name: '',
        description: '',
        category: '',
        defaultPriority: 'medium',
        estimatedDuration: 7,
        department: ''
    });

    // Template edit form state
    const [editTemplateForm, setEditTemplateForm] = useState({
        id: 0,
        name: '',
        description: '',
        category: '',
        defaultPriority: 'medium',
        estimatedDuration: 7,
        department: ''
    });

    // Get unique categories for filter
    const categories = templates && Array.isArray(templates) ? Array.from(new Set(templates.map((t: Template) => t.category))) as string[] : [];

    // Filter templates based on search and category
    const filteredTemplates = templates && Array.isArray(templates) ? templates.filter((template: Template) => {
        const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             template.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = filterCategory === 'all' || template.category === filterCategory;
        return matchesSearch && matchesCategory;
    }) : [];

    // Check for success message on page load
    useEffect(() => {
        if (flash && flash.success) {
            setShowSuccessMessage(true);
            // Hide the message after 3 seconds
            setTimeout(() => {
                setShowSuccessMessage(false);
            }, 3000);
        }
        
        // If we're editing a template, populate the edit form
        if (editingTemplate) {
            setEditTemplateForm({
                id: editingTemplate.id,
                name: editingTemplate.name,
                description: editingTemplate.description,
                category: editingTemplate.category || '',
                defaultPriority: editingTemplate.priority || 'medium',
                estimatedDuration: editingTemplate.estimated_duration || 7,
                department: editingTemplate.department || ''
            });
            setShowEditModal(true);
        }
    }, [flash, editingTemplate]);

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Templates', href: route('tasks.templates') }
    ];

    // Handle template form input changes
    const handleTemplateFormChange = (field: string, value: string) => {
        setTemplateForm(prev => ({ ...prev, [field]: value }));
    };

    // Handle edit template form input changes
    const handleEditTemplateFormChange = (field: string, value: string) => {
        setEditTemplateForm(prev => ({ ...prev, [field]: value }));
    };

    // Handle template creation
    const handleCreateTemplate = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Basic validation
        if (!templateForm.name || !templateForm.description) {
            alert('Please fill in all required fields');
            return;
        }

        // Submit form to backend
        router.post(route('tasks.templates.store'), {
            name: templateForm.name,
            description: templateForm.description,
            category: templateForm.category || 'General',
            priority: templateForm.defaultPriority,
            estimated_duration: templateForm.estimatedDuration,
            department: templateForm.department || null
        }, {
            onSuccess: () => {
                // Close modal
                setShowCreateModal(false);
                
                // Reset form
                setTemplateForm({
                    name: '',
                    description: '',
                    category: '',
                    defaultPriority: 'medium',
                    estimatedDuration: 7,
                    department: ''
                });
                
                // Show success message
                setShowSuccessMessage(true);
                setTimeout(() => {
                    setShowSuccessMessage(false);
                }, 3000);
            },
            onError: (errors) => {
                // Handle validation errors
                console.error('Template creation failed:', errors);
                alert('Template creation failed. Please check the form and try again.');
            }
        });
    };

    // Handle template update
    const handleUpdateTemplate = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Basic validation
        if (!editTemplateForm.name || !editTemplateForm.description) {
            alert('Please fill in all required fields');
            return;
        }

        // Submit form to backend
        router.put(route('tasks.templates.update', editTemplateForm.id), {
            name: editTemplateForm.name,
            description: editTemplateForm.description,
            category: editTemplateForm.category || 'General',
            priority: editTemplateForm.defaultPriority,
            estimated_duration: editTemplateForm.estimatedDuration,
            department: editTemplateForm.department || null
        }, {
            onSuccess: () => {
                // Close modal
                setShowEditModal(false);
                
                // Show success message
                setShowSuccessMessage(true);
                setTimeout(() => {
                    setShowSuccessMessage(false);
                }, 3000);
            },
            onError: (errors) => {
                // Handle validation errors
                console.error('Template update failed:', errors);
                alert('Template update failed. Please check the form and try again.');
            }
        });
    };

    // Handle template deletion
    const handleDeleteTemplate = () => {
        if (templateToDelete === null) return;
        
        router.delete(route('tasks.templates.destroy', templateToDelete), {
            onSuccess: () => {
                // Close confirmation
                setTemplateToDelete(null);
                
                // Show success message
                setShowSuccessMessage(true);
                setTimeout(() => {
                    setShowSuccessMessage(false);
                }, 3000);
            },
            onError: (errors) => {
                // Handle errors
                console.error('Template deletion failed:', errors);
                alert('Template deletion failed. Please try again.');
                setTemplateToDelete(null);
            }
        });
    };

    // Handle "Use" template button
    const handleUseTemplate = (templateId: number) => {
        // Redirect to create task page with template pre-filled
        router.visit(route('tasks.create', { template: templateId }));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Task Templates - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                {/* Animated Background */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-cyan-500/5 to-green-500/5"></div>
                
                {/* Success Message */}
                {showSuccessMessage && (
                    <div className="fixed top-4 right-4 z-50">
                        <div className="bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-2">
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Operation completed successfully!</span>
                        </div>
                    </div>
                )}
                
                {/* Delete Confirmation Modal */}
                {templateToDelete !== null && (
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Confirm Deletion</h2>
                            </div>
                            
                            <div className="p-6">
                                <p className="text-gray-600 dark:text-gray-400 mb-6">
                                    Are you sure you want to delete this template? This action cannot be undone.
                                </p>
                                
                                <div className="flex justify-end gap-3">
                                    <button
                                        onClick={() => setTemplateToDelete(null)}
                                        className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleDeleteTemplate}
                                        className="px-6 py-3 bg-red-600 text-white rounded-xl font-medium shadow-lg hover:bg-red-700 transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                
                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-blue-500 via-cyan-500 to-green-500 flex items-center justify-center shadow-xl">
                                <FileText className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-green-600 bg-clip-text text-transparent">
                                    Task Templates
                                </h1>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                    Create, manage, and use templates for recurring tasks
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="max-w-6xl mx-auto">
                        {/* Search and Filters */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search templates..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white/80 dark:bg-gray-800/80 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent backdrop-blur-sm transition-all duration-200 shadow-sm"
                                />
                            </div>
                            <select 
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white/80 dark:bg-gray-800/80 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent backdrop-blur-sm transition-all duration-200 shadow-sm min-w-[160px]"
                            >
                                <option value="all">All Categories</option>
                                {categories.map((category: string) => (
                                    <option key={category} value={category}>{category}</option>
                                ))}
                            </select>
                            <button 
                                onClick={() => setShowCreateModal(true)}
                                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-200 flex items-center gap-2"
                            >
                                <Plus className="h-5 w-5" />
                                New Template
                            </button>
                        </div>

                        {/* Templates Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredTemplates.map((template: Template) => (
                                <div 
                                    key={template.id} 
                                    className="bg-white/80 dark:bg-gray-800/80 rounded-2xl border border-white/40 p-6 shadow-xl backdrop-blur-sm hover:shadow-2xl transition-all duration-300 group"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                                            <FileText className="h-6 w-6 text-white" />
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button 
                                                onClick={() => handleUseTemplate(template.id)}
                                                className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50 transition-colors"
                                                title="Use Template"
                                            >
                                                <Copy className="h-4 w-4" />
                                            </button>
                                            <button 
                                                onClick={() => {
                                                    setEditTemplateForm({
                                                        id: template.id,
                                                        name: template.name,
                                                        description: template.description,
                                                        category: template.category || '',
                                                        defaultPriority: 'medium',
                                                        estimatedDuration: 7,
                                                        department: ''
                                                    });
                                                    setShowEditModal(true);
                                                }}
                                                className="p-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors"
                                                title="Edit Template"
                                            >
                                                <Edit className="h-4 w-4" />
                                            </button>
                                            <button 
                                                onClick={() => setTemplateToDelete(template.id)}
                                                className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50 transition-colors"
                                                title="Delete Template"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                        {template.name}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                                        {template.description}
                                    </p>
                                    
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                            {template.category}
                                        </span>
                                    </div>
                                    
                                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                                        <div className="flex items-center gap-1">
                                            <Users className="h-4 w-4" />
                                            <span>
                                                {typeof template.created_by === 'object' && template.created_by !== null 
                                                    ? (template.created_by as User).name 
                                                    : template.created_by}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Calendar className="h-4 w-4" />
                                            <span>{new Date(template.created_at).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                                        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                                            <Copy className="h-4 w-4" />
                                            <span>Used {template.used_count} times</span>
                                        </div>
                                        <button 
                                            onClick={() => handleUseTemplate(template.id)}
                                            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200 flex items-center gap-1"
                                        >
                                            <Plus className="h-4 w-4" />
                                            Use
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {filteredTemplates.length === 0 && (
                            <div className="text-center py-12">
                                <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No templates found</h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">
                                    {searchQuery || filterCategory !== 'all' 
                                        ? 'Try adjusting your search or filter criteria.' 
                                        : 'Get started by creating your first task template.'}
                                </p>
                                <button 
                                    onClick={() => setShowCreateModal(true)}
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-200"
                                >
                                    <Plus className="h-5 w-5" />
                                    Create Template
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Create Template Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <form onSubmit={handleCreateTemplate}>
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Create New Template</h2>
                                    <button 
                                        type="button"
                                        onClick={() => setShowCreateModal(false)}
                                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                    >
                                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            
                            <div className="p-6">
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Template Name *
                                        </label>
                                        <input
                                            type="text"
                                            value={templateForm.name}
                                            onChange={(e) => handleTemplateFormChange('name', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                            placeholder="Enter template name..."
                                            required
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Description *
                                        </label>
                                        <textarea
                                            value={templateForm.description}
                                            onChange={(e) => handleTemplateFormChange('description', e.target.value)}
                                            rows={3}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                            placeholder="Describe what this template is for..."
                                            required
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Category
                                        </label>
                                        <select 
                                            value={templateForm.category}
                                            onChange={(e) => handleTemplateFormChange('category', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500">
                                            <option value="">Select a category</option>
                                            <option value="Reporting">Reporting</option>
                                            <option value="Quality Assurance">Quality Assurance</option>
                                            <option value="Human Resources">Human Resources</option>
                                            <option value="IT">IT</option>
                                            <option value="Finance">Finance</option>
                                            <option value="Operations">Operations</option>
                                        </select>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Default Priority
                                            </label>
                                            <select 
                                                value={templateForm.defaultPriority}
                                                onChange={(e) => handleTemplateFormChange('defaultPriority', e.target.value)}
                                                className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500">
                                                <option value="low">Low</option>
                                                <option value="medium">Medium</option>
                                                <option value="high">High</option>
                                                <option value="urgent">Urgent</option>
                                            </select>
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Estimated Duration (days)
                                            </label>
                                            <input
                                                type="number"
                                                value={templateForm.estimatedDuration}
                                                onChange={(e) => handleTemplateFormChange('estimatedDuration', e.target.value)}
                                                min="1"
                                                className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                            />
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Department
                                        </label>
                                        <input
                                            type="text"
                                            value={templateForm.department}
                                            onChange={(e) => handleTemplateFormChange('department', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                            placeholder="Enter department (optional)..."
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateModal(false)}
                                    className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                                >
                                    Create Template
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Template Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <form onSubmit={handleUpdateTemplate}>
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Template</h2>
                                    <button 
                                        type="button"
                                        onClick={() => setShowEditModal(false)}
                                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                    >
                                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            
                            <div className="p-6">
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Template Name *
                                        </label>
                                        <input
                                            type="text"
                                            value={editTemplateForm.name}
                                            onChange={(e) => handleEditTemplateFormChange('name', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                            placeholder="Enter template name..."
                                            required
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Description *
                                        </label>
                                        <textarea
                                            value={editTemplateForm.description}
                                            onChange={(e) => handleEditTemplateFormChange('description', e.target.value)}
                                            rows={3}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                            placeholder="Describe what this template is for..."
                                            required
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Category
                                        </label>
                                        <select 
                                            value={editTemplateForm.category}
                                            onChange={(e) => handleEditTemplateFormChange('category', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500">
                                            <option value="">Select a category</option>
                                            <option value="Reporting">Reporting</option>
                                            <option value="Quality Assurance">Quality Assurance</option>
                                            <option value="Human Resources">Human Resources</option>
                                            <option value="IT">IT</option>
                                            <option value="Finance">Finance</option>
                                            <option value="Operations">Operations</option>
                                        </select>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Default Priority
                                            </label>
                                            <select 
                                                value={editTemplateForm.defaultPriority}
                                                onChange={(e) => handleEditTemplateFormChange('defaultPriority', e.target.value)}
                                                className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500">
                                                <option value="low">Low</option>
                                                <option value="medium">Medium</option>
                                                <option value="high">High</option>
                                                <option value="urgent">Urgent</option>
                                            </select>
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Estimated Duration (days)
                                            </label>
                                            <input
                                                type="number"
                                                value={editTemplateForm.estimatedDuration}
                                                onChange={(e) => handleEditTemplateFormChange('estimatedDuration', e.target.value)}
                                                min="1"
                                                className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                            />
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Department
                                        </label>
                                        <input
                                            type="text"
                                            value={editTemplateForm.department}
                                            onChange={(e) => handleEditTemplateFormChange('department', e.target.value)}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                            placeholder="Enter department (optional)..."
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowEditModal(false)}
                                    className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                                >
                                    Update Template
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}