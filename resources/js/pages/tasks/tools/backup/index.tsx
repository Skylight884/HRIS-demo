import React, { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    Database,
    Plus,
    Calendar,
    Filter,
    Search,
    RefreshCw,
    Download,
    Trash2,
    Play,
    Pause,
    CheckCircle,
    Clock,
    AlertTriangle
} from 'lucide-react';

interface BackupData {
  id: number;
  name: string;
  date: string;
  size: string;
  type: 'full' | 'incremental';
  status: 'completed' | 'pending' | 'failed';
}

export default function BackupPage() {
  const { auth, myEmployee, backups } = usePage().props as any;
  const [backupType, setBackupType] = useState<'full' | 'incremental'>('full');
  const [backupName, setBackupName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Mock data if not provided
  const mockBackups: BackupData[] = [
    { id: 1, name: 'Full Backup - Oct 20, 2025', date: '2025-10-20 14:30', size: '2.4 GB', type: 'full', status: 'completed' },
    { id: 2, name: 'Incremental Backup - Oct 19, 2025', date: '2025-10-19 22:15', size: '850 MB', type: 'incremental', status: 'completed' },
    { id: 3, name: 'Full Backup - Oct 15, 2025', date: '2025-10-15 09:45', size: '2.3 GB', type: 'full', status: 'completed' },
    { id: 4, name: 'Daily Backup - Oct 18, 2025', date: '2025-10-18 01:00', size: '720 MB', type: 'incremental', status: 'failed' },
  ];

  const backupList = backups || mockBackups;

  const breadcrumbs = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Tasks', href: '/tasks' },
    { title: 'Tools', href: '/tasks/tools' },
    { title: 'Backup', href: '/tasks/tools/backup' }
  ];

  const handleCreateBackup = () => {
    setIsLoading(true);
    // Simulate backup creation
    setTimeout(() => {
      setIsLoading(false);
      alert(`Backup "${backupName || `New ${backupType} backup`}" created successfully!`);
      setBackupName('');
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'full': return 'bg-blue-100 text-blue-800';
      case 'incremental': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Backup Tasks" />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
        <div className="flex">
          <TaskSidebar 
            activeTab="backup"
            myEmployee={myEmployee}
            auth={auth}
          />
          
          <div className="flex-1 relative container mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                  <Database className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    Backup Tasks
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Create and manage system backups
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Create New Backup</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Backup Type</label>
                    <select
                      value={backupType}
                      onChange={(e) => setBackupType(e.target.value as 'full' | 'incremental')}
                      className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    >
                      <option value="full">Full Backup</option>
                      <option value="incremental">Incremental Backup</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Backup Name (Optional)</label>
                    <input
                      type="text"
                      value={backupName}
                      onChange={(e) => setBackupName(e.target.value)}
                      placeholder={`Enter backup name`}
                      className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    />
                  </div>
                  
                  <div className="flex items-end">
                    <button
                      onClick={handleCreateBackup}
                      disabled={isLoading}
                      className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                        isLoading ? 'bg-indigo-400' : 'bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700'
                      } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200`}
                    >
                      {isLoading ? 'Creating...' : 'Create Backup'}
                    </button>
                  </div>
                </div>
                
                <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-md border border-blue-200 dark:border-blue-800">
                  <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">Backup Information</h4>
                  <ul className="text-sm text-blue-700 dark:text-blue-300 list-disc pl-5 space-y-1">
                    <li>Full backups include all task data, attachments, and configurations</li>
                    <li>Incremental backups only include changes since the last backup</li>
                    <li>All backups are encrypted and stored securely</li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Backup Status</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">Last Backup</span>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">2 hours ago</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Database className="h-5 w-5 text-blue-500" />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">Storage Used</span>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">12.4 GB</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-purple-500" />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">Next Scheduled</span>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Tomorrow 01:00</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">Backup History</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {backupList.length} backups
                    </span>
                    <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <RefreshCw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Backup Name
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Date & Time
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Size
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Type
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Status
                        </th>
                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {backupList.map((backup: BackupData) => (
                        <tr key={backup.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                            {backup.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                            {backup.date}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                            {backup.size}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getTypeColor(backup.type)}`}>
                              {backup.type}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(backup.status)}`}>
                              {backup.status.charAt(0).toUpperCase() + backup.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <a href="#" className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 mr-3">Download</a>
                            <a href="#" className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">Delete</a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {backupList.length === 0 && (
                  <div className="text-center py-12">
                    <Database className="h-12 w-12 text-gray-400 mx-auto" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mt-4">No backups found</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">
                      Create your first backup to get started
                    </p>
                    <button
                      onClick={handleCreateBackup}
                      className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Create First Backup
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}