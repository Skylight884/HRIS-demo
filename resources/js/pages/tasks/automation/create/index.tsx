import React, { useState } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import { Calendar, FileText, User, ChevronLeft } from 'lucide-react';

export default function CreateAutomation() {
    const { myEmployee, auth } = usePage().props as any;

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Automation', href: '/tasks/automation' },
        { title: 'Create Automation', href: '/tasks/automation/create' },
    ];

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        triggerType: 'Daily',
        assignedTo: '',
        startDate: '',
        endDate: '',
    });

    // Mock users for assignedTo dropdown
    const mockUsers = [
        { id: 1, name: 'Admin HRIS' },
        { id: 2, name: 'HR Manager' },
        { id: 3, name: 'Medical Director' },
        { id: 4, name: 'Dr. Sarah Wilson' },
        { id: 5, name: 'Nurse Sarah Wilson' },
        { id: 6, name: 'Alex Thompson (IT Manager)' },
        { id: 7, name: 'Sarah Lee (Finance Manager)' },
        { id: 8, name: 'Kevin Martinez (Marketing Manager)' },
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would send data to the backend
        console.log('Form submitted:', formData);
        // Redirect to automation page after submission
        router.visit('/tasks/automation');
    };

    const handleCancel = () => {
        router.visit('/tasks/automation');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Automation - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="automation"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                    <FileText className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                        Create Automation
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Set up new automated workflows and recurring tasks
                                    </p>
                                </div>
                            </div>
                            
                            <button 
                                onClick={handleCancel}
                                className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                                <ChevronLeft className="h-4 w-4" />
                                Back to Automation
                            </button>
                        </div>

                        {/* Main Content */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-8">
                            <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
                                <div className="space-y-6">
                                    {/* Automation Name */}
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Automation Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors"
                                            placeholder="Enter automation name"
                                        />
                                    </div>

                                    {/* Description */}
                                    <div>
                                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Description
                                        </label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            value={formData.description}
                                            onChange={handleInputChange}
                                            rows={4}
                                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors"
                                            placeholder="Describe what this automation does"
                                        />
                                    </div>

                                    {/* Trigger Type */}
                                    <div>
                                        <label htmlFor="triggerType" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Trigger Type
                                        </label>
                                        <select
                                            id="triggerType"
                                            name="triggerType"
                                            value={formData.triggerType}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors"
                                        >
                                            <option value="Daily">Daily</option>
                                            <option value="Weekly">Weekly</option>
                                            <option value="Monthly">Monthly</option>
                                            <option value="Custom Event">Custom Event</option>
                                        </select>
                                    </div>

                                    {/* Assigned To */}
                                    <div>
                                        <label htmlFor="assignedTo" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Assigned To
                                        </label>
                                        <select
                                            id="assignedTo"
                                            name="assignedTo"
                                            value={formData.assignedTo}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors"
                                        >
                                            <option value="">Select a user</option>
                                            {mockUsers.map(user => (
                                                <option key={user.id} value={user.id}>
                                                    {user.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Date Range */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Start Date
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="date"
                                                    id="startDate"
                                                    name="startDate"
                                                    value={formData.startDate}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-3 pl-10 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors"
                                                />
                                                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                            </div>
                                        </div>
                                        
                                        <div>
                                            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                End Date
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="date"
                                                    id="endDate"
                                                    name="endDate"
                                                    value={formData.endDate}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-3 pl-10 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors"
                                                />
                                                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex justify-end gap-4 pt-6">
                                        <button
                                            type="button"
                                            onClick={handleCancel}
                                            className="px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-green-700 transition-all duration-200 font-medium"
                                        >
                                            Save Automation
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}