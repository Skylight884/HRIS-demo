import React, { useState } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import { Plus, Edit, Trash2, ChevronLeft, Play, Pause, AlertCircle } from 'lucide-react';

export default function ManageRules() {
    const { myEmployee, auth } = usePage().props as any;

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Automation', href: '/tasks/automation' },
        { title: 'Manage Rules', href: '/tasks/automation/manage' },
    ];

    // Mock data for automation rules
    const [rules, setRules] = useState([
        { id: 1, name: 'Daily Report Generation', trigger: 'Daily', status: 'Active', lastRun: '2025-10-22 09:00:00' },
        { id: 2, name: 'Weekly Task Summary', trigger: 'Weekly', status: 'Paused', lastRun: '2025-10-21 09:00:00' },
        { id: 3, name: 'Monthly Performance Review', trigger: 'Monthly', status: 'Active', lastRun: '2025-10-01 09:00:00' },
        { id: 4, name: 'New Employee Onboarding', trigger: 'Custom Event', status: 'Error', lastRun: '2025-10-20 14:30:00' },
        { id: 5, name: 'Department Budget Check', trigger: 'Daily', status: 'Active', lastRun: '2025-10-22 08:00:00' },
    ]);

    // Modal states
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedRule, setSelectedRule] = useState<any>(null);

    const handleAddRule = () => {
        router.visit('/tasks/automation/create');
    };

    const handleEditRule = (rule: any) => {
        setSelectedRule(rule);
        setShowEditModal(true);
    };

    const handleDeleteRule = (rule: any) => {
        setSelectedRule(rule);
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        setRules(rules.filter(rule => rule.id !== selectedRule.id));
        setShowDeleteModal(false);
        setSelectedRule(null);
    };

    const toggleRuleStatus = (id: number) => {
        setRules(rules.map(rule => 
            rule.id === id 
                ? { ...rule, status: rule.status === 'Active' ? 'Paused' : 'Active' } 
                : rule
        ));
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
            case 'Paused': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'Error': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Active': return <Play className="h-4 w-4" />;
            case 'Paused': return <Pause className="h-4 w-4" />;
            case 'Error': return <AlertCircle className="h-4 w-4" />;
            default: return null;
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Automation Rules - HRIS Rumah Sakit Mata" />
            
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
                                    <Edit className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                        Manage Automation Rules
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Configure and manage automation rules and workflows
                                    </p>
                                </div>
                            </div>
                            
                            <button 
                                onClick={() => router.visit('/tasks/automation')}
                                className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                            >
                                <ChevronLeft className="h-4 w-4" />
                                Back to Automation
                            </button>
                        </div>

                        {/* Main Content */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl p-8">
                            {/* Add Rule Button */}
                            <div className="flex justify-end mb-6">
                                <button
                                    onClick={handleAddRule}
                                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-green-700 transition-all duration-200 font-medium"
                                >
                                    <Plus className="h-4 w-4" />
                                    Add Rule
                                </button>
                            </div>

                            {/* Rules Table */}
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th scope="col" className="px-6 py-3">Name</th>
                                            <th scope="col" className="px-6 py-3">Trigger</th>
                                            <th scope="col" className="px-6 py-3">Status</th>
                                            <th scope="col" className="px-6 py-3">Last Run</th>
                                            <th scope="col" className="px-6 py-3">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rules.map((rule) => (
                                            <tr 
                                                key={rule.id} 
                                                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                                            >
                                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                    {rule.name}
                                                </td>
                                                <td className="px-6 py-4">
                                                    {rule.trigger}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(rule.status)}`}>
                                                        {getStatusIcon(rule.status)}
                                                        {rule.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {rule.lastRun}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() => toggleRuleStatus(rule.id)}
                                                            className={`p-2 rounded-lg ${
                                                                rule.status === 'Active' 
                                                                    ? 'text-yellow-600 hover:bg-yellow-100 dark:hover:bg-yellow-900/30' 
                                                                    : 'text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30'
                                                            }`}
                                                            title={rule.status === 'Active' ? 'Pause' : 'Activate'}
                                                        >
                                                            {rule.status === 'Active' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                                                        </button>
                                                        <button
                                                            onClick={() => handleEditRule(rule)}
                                                            className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg"
                                                            title="Edit"
                                                        >
                                                            <Edit className="h-4 w-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteRule(rule)}
                                                            className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg"
                                                            title="Delete"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Edit Modal */}
                {showEditModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md">
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                    Edit Automation Rule
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">
                                    Editing rule: {selectedRule?.name}
                                </p>
                                <div className="flex justify-end gap-3">
                                    <button
                                        onClick={() => setShowEditModal(false)}
                                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={() => {
                                            router.visit(`/tasks/automation/create`);
                                            setShowEditModal(false);
                                        }}
                                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg shadow hover:from-blue-700 hover:to-green-700"
                                    >
                                        Edit Rule
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Delete Confirmation Modal */}
                {showDeleteModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md">
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    Delete Automation Rule
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">
                                    Are you sure you want to delete the rule "{selectedRule?.name}"? This action cannot be undone.
                                </p>
                                <div className="flex justify-end gap-3">
                                    <button
                                        onClick={() => setShowDeleteModal(false)}
                                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={confirmDelete}
                                        className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}