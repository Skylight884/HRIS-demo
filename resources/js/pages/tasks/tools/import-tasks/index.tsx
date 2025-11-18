import React, { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    Upload,
    FileText,
    Database,
    CheckCircle,
    AlertCircle,
    Clock,
    Users,
    Building,
    Calendar,
    Settings,
    Download,
    HelpCircle,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';

// Define TypeScript interfaces
interface ImportData {
    totalImports: number;
    successfulImports: number;
    failedImports: number;
    pendingImports: number;
    importSuccessRate: number;
}

interface ImportTemplate {
    id: string;
    name: string;
    description: string;
    fields: string[];
    sampleFile: string;
}

interface ImportHistory {
    id: number;
    fileName: string;
    date: string;
    status: string;
    records: number;
    success: number;
    failed: number;
}

export default function ImportTasks() {
    const { myEmployee, auth, importData } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [dragActive, setDragActive] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [importStatus, setImportStatus] = useState<'idle' | 'uploading' | 'processing' | 'completed' | 'error'>('idle');
    const [importProgress, setImportProgress] = useState(0);

    // Use real data from backend or fallback to mock data
    const data: ImportData = importData?.summary || {
        totalImports: 24,
        successfulImports: 21,
        failedImports: 2,
        pendingImports: 1,
        importSuccessRate: 87.5
    };

    const templates: ImportTemplate[] = importData?.templates || [
        { 
            id: 'basic', 
            name: 'Basic Task Template', 
            description: 'Standard task fields: title, description, assignee, due date', 
            fields: ['Title', 'Description', 'Assignee', 'Due Date', 'Priority'],
            sampleFile: 'basic-task-template.csv'
        },
        { 
            id: 'detailed', 
            name: 'Detailed Task Template', 
            description: 'All task fields including tags, notes, attachments', 
            fields: ['Title', 'Description', 'Assignee', 'Due Date', 'Priority', 'Tags', 'Notes', 'Department'],
            sampleFile: 'detailed-task-template.csv'
        },
        { 
            id: 'bulk', 
            name: 'Bulk Assignment Template', 
            description: 'Multiple tasks with bulk assignee mapping', 
            fields: ['Title', 'Description', 'Assignees', 'Due Date', 'Priority', 'Department'],
            sampleFile: 'bulk-assignment-template.csv'
        }
    ];

    const importHistory: ImportHistory[] = importData?.history || [
        { id: 1, fileName: 'q3-tasks-import.csv', date: '2025-09-28', status: 'Completed', records: 45, success: 43, failed: 2 },
        { id: 2, fileName: 'urgent-tasks-bulk.xlsx', date: '2025-09-25', status: 'Completed', records: 12, success: 12, failed: 0 },
        { id: 3, fileName: 'department-tasks.json', date: '2025-09-20', status: 'Failed', records: 0, success: 0, failed: 0 },
        { id: 4, fileName: 'monthly-tasks-import.csv', date: '2025-09-15', status: 'Completed', records: 38, success: 36, failed: 2 },
        { id: 5, fileName: 'project-tasks.xlsx', date: '2025-09-10', status: 'Completed', records: 27, success: 27, failed: 0 }
    ];

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Tools', href: '/tasks/tools' },
        { title: 'Import Tasks', href: '/tasks/tools/import-tasks' }
    ];

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setSelectedFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
        }
    };

    const handleImport = () => {
        if (!selectedFile) return;
        
        setImportStatus('uploading');
        setImportProgress(0);
        
        // Simulate file upload and processing
        const interval = setInterval(() => {
            setImportProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setImportStatus('completed');
                    return 100;
                }
                return prev + 10;
            });
        }, 200);
    };

    const onButtonClick = () => {
        const fileInput = document.getElementById('file-input') as HTMLInputElement;
        fileInput?.click();
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Import Tasks - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="import"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                    <Upload className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                        Import Tasks
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Upload task data from files to bulk create tasks
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Import Overview Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                        <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.totalImports}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Imports</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">All import attempts</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.successfulImports}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Successful</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Completed imports</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                        <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.failedImports}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Failed</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Import errors</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                                        <Clock className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.pendingImports}</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Pending</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">In progress imports</p>
                            </div>
                            
                            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                        <Database className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{data.importSuccessRate}%</span>
                                </div>
                                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Success Rate</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Overall success percentage</p>
                            </div>
                        </div>

                        {/* Import Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Upload File</h2>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Select a file to import tasks</p>
                                </div>
                                
                                <div className="p-6">
                                    <div 
                                        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
                                            dragActive 
                                                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                                                : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500'
                                        }`}
                                        onDragEnter={handleDrag}
                                        onDragLeave={handleDrag}
                                        onDragOver={handleDrag}
                                        onDrop={handleDrop}
                                    >
                                        <input 
                                            id="file-input"
                                            type="file" 
                                            className="hidden" 
                                            onChange={handleChange}
                                            accept=".csv,.xlsx,.xls,.json"
                                        />
                                        
                                        <div className="flex flex-col items-center justify-center gap-4">
                                            <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                <Upload className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                            </div>
                                            
                                            {selectedFile ? (
                                                <div className="text-center">
                                                    <p className="font-medium text-gray-900 dark:text-white">{selectedFile.name}</p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                                        {(selectedFile.size / 1024).toFixed(2)} KB
                                                    </p>
                                                    <button 
                                                        onClick={() => setSelectedFile(null)}
                                                        className="mt-3 text-sm text-red-600 dark:text-red-400 hover:underline"
                                                    >
                                                        Remove file
                                                    </button>
                                                </div>
                                            ) : (
                                                <>
                                                    <div>
                                                        <p className="font-medium text-gray-900 dark:text-white">Drag & drop your file here</p>
                                                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                                            Supported formats: CSV, Excel, JSON
                                                        </p>
                                                    </div>
                                                    <button
                                                        onClick={onButtonClick}
                                                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                                                    >
                                                        Browse Files
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                    
                                    {selectedFile && (
                                        <div className="mt-6">
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="font-medium text-gray-900 dark:text-white">Import Settings</h3>
                                                <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
                                                    <Settings className="h-4 w-4" />
                                                    Advanced
                                                </button>
                                            </div>
                                            
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-8 w-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                            <Users className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-900 dark:text-white">Assignee Mapping</p>
                                                            <p className="text-sm text-gray-500 dark:text-gray-400">Map imported names to existing users</p>
                                                        </div>
                                                    </div>
                                                    <label className="relative inline-flex items-center cursor-pointer">
                                                        <input type="checkbox" className="sr-only peer" defaultChecked />
                                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                                                    </label>
                                                </div>
                                                
                                                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-8 w-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                                            <Calendar className="h-4 w-4 text-green-600 dark:text-green-400" />
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-900 dark:text-white">Date Format</p>
                                                            <p className="text-sm text-gray-500 dark:text-gray-400">Automatic detection</p>
                                                        </div>
                                                    </div>
                                                    <label className="relative inline-flex items-center cursor-pointer">
                                                        <input type="checkbox" className="sr-only peer" defaultChecked />
                                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                                                    </label>
                                                </div>
                                                
                                                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-8 w-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                                            <Building className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-900 dark:text-white">Department Mapping</p>
                                                            <p className="text-sm text-gray-500 dark:text-gray-400">Map departments to existing groups</p>
                                                        </div>
                                                    </div>
                                                    <label className="relative inline-flex items-center cursor-pointer">
                                                        <input type="checkbox" className="sr-only peer" />
                                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                                                    </label>
                                                </div>
                                            </div>
                                            
                                            <button
                                                onClick={handleImport}
                                                disabled={importStatus === 'uploading' || importStatus === 'processing'}
                                                className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                            >
                                                {importStatus === 'uploading' || importStatus === 'processing' ? (
                                                    <>
                                                        <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                                                        {importStatus === 'uploading' ? 'Uploading...' : 'Processing...'}
                                                    </>
                                                ) : (
                                                    <>
                                                        <Upload className="h-4 w-4" />
                                                        Import Tasks
                                                    </>
                                                )}
                                            </button>
                                            
                                            {importStatus === 'processing' && (
                                                <div className="mt-4">
                                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                                        <div 
                                                            className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                                                            style={{ width: `${importProgress}%` }}
                                                        ></div>
                                                    </div>
                                                    <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">
                                                        Processing {importProgress}% complete
                                                    </p>
                                                </div>
                                            )}
                                            
                                            {importStatus === 'completed' && (
                                                <div className="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800 flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                                        <span className="text-green-800 dark:text-green-200">Import completed successfully!</span>
                                                    </div>
                                                    <button className="text-green-700 dark:text-green-300 hover:underline">
                                                        View Results
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Templates and Help */}
                            <div className="space-y-8">
                                {/* Templates */}
                                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Import Templates</h2>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Download sample files</p>
                                    </div>
                                    
                                    <div className="p-6">
                                        <div className="space-y-4">
                                            {templates.map((template) => {
                                                return (
                                                    <div key={template.id} className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl hover:shadow-md transition-all duration-200">
                                                        <h3 className="font-medium text-gray-900 dark:text-white">{template.name}</h3>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{template.description}</p>
                                                        <div className="mt-3 flex flex-wrap gap-2">
                                                            {template.fields.slice(0, 3).map((field, index) => (
                                                                <span key={index} className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                                                    {field}
                                                                </span>
                                                            ))}
                                                            {template.fields.length > 3 && (
                                                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300">
                                                                    +{template.fields.length - 3} more
                                                                </span>
                                                            )}
                                                        </div>
                                                        <button className="mt-3 text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
                                                            <Download className="h-4 w-4" />
                                                            Download Sample
                                                        </button>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>

                                {/* Help */}
                                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                                    <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Need Help?</h2>
                                        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Import guidelines and support</p>
                                    </div>
                                    
                                    <div className="p-6">
                                        <div className="space-y-4">
                                            <div className="flex items-start gap-3">
                                                <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                                                <div>
                                                    <h3 className="font-medium text-gray-900 dark:text-white">Import Guidelines</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                        Learn about file formats, required fields, and best practices for importing tasks.
                                                    </p>
                                                    <button className="mt-2 text-sm text-blue-600 dark:text-blue-400 hover:underline">
                                                        View Documentation
                                                    </button>
                                                </div>
                                            </div>
                                            
                                            <div className="flex items-start gap-3">
                                                <AlertCircle className="h-5 w-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                                                <div>
                                                    <h3 className="font-medium text-gray-900 dark:text-white">Troubleshooting</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                        Common import errors and how to resolve them.
                                                    </p>
                                                    <button className="mt-2 text-sm text-orange-600 dark:text-orange-400 hover:underline">
                                                        View Solutions
                                                    </button>
                                                </div>
                                            </div>
                                            
                                            <div className="flex items-start gap-3">
                                                <Users className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                                                <div>
                                                    <h3 className="font-medium text-gray-900 dark:text-white">Support</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                        Contact support team for assistance with complex imports.
                                                    </p>
                                                    <button className="mt-2 text-sm text-green-600 dark:text-green-400 hover:underline">
                                                        Contact Support
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Import History */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
                            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Import History</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Recent import activities</p>
                            </div>
                            
                            <div className="p-6">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">File Name</th>
                                                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Date</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Status</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Records</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Success</th>
                                                <th className="text-center py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">Failed</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {importHistory.map((history) => {
                                                return (
                                                    <tr key={history.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                                        <td className="py-4 px-4">
                                                            <div className="flex items-center gap-3">
                                                                <div className="h-8 w-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                                                    <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                                                </div>
                                                                <span className="font-medium text-gray-900 dark:text-white">{history.fileName}</span>
                                                            </div>
                                                        </td>
                                                        <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                                                            {history.date}
                                                        </td>
                                                        <td className="py-4 px-4 text-center">
                                                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                                history.status === 'Completed' 
                                                                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                                                    : history.status === 'Failed'
                                                                    ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                                                    : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
                                                            }`}>
                                                                {history.status}
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-4 text-center text-sm text-gray-900 dark:text-white">
                                                            {history.records}
                                                        </td>
                                                        <td className="py-4 px-4 text-center">
                                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                                                {history.success}
                                                            </span>
                                                        </td>
                                                        <td className="py-4 px-4 text-center">
                                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                                                                {history.failed}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}