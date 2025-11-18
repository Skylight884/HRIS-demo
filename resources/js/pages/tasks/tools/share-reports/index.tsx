import React, { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    Share2,
    User,
    Users,
    Mail,
    Link,
    Copy,
    Check,
    Eye,
    Download,
    Filter,
    Search,
    Calendar,
    RefreshCw,
    Trash2,
    Settings
} from 'lucide-react';

interface SharedReport {
  id: number;
  title: string;
  owner: string;
  sharedWith: string[];
  dateShared: string;
  expiryDate: string;
  accessLevel: 'view' | 'edit' | 'download';
  status: 'active' | 'expired';
}

interface ShareTemplate {
  id: number;
  name: string;
  description: string;
  lastUsed: string;
  usageCount: number;
}

export default function ShareReportsPage() {
  const { auth, myEmployee, sharedReports, shareTemplates } = usePage().props as any;
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterAccess, setFilterAccess] = useState('all');
  const [selectedReports, setSelectedReports] = useState<Set<number>>(new Set());
  const [bulkAction, setBulkAction] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [shareEmail, setShareEmail] = useState('');
  const [accessLevel, setAccessLevel] = useState<'view' | 'edit' | 'download'>('view');
  const [expiryDate, setExpiryDate] = useState('');

  // Mock data if not provided
  const mockSharedReports: SharedReport[] = [
    { 
      id: 1, 
      title: 'Q3 Performance Report', 
      owner: 'Alex Thompson', 
      sharedWith: ['maria@example.com', 'james@example.com'], 
      dateShared: '2025-10-15', 
      expiryDate: '2025-11-15', 
      accessLevel: 'view', 
      status: 'active' 
    },
    { 
      id: 2, 
      title: 'Department Budget Analysis', 
      owner: 'You', 
      sharedWith: ['sarah@example.com', 'lisa@example.com', 'mike@example.com'], 
      dateShared: '2025-10-10', 
      expiryDate: '2025-11-10', 
      accessLevel: 'download', 
      status: 'active' 
    },
    { 
      id: 3, 
      title: 'Employee Productivity Metrics', 
      owner: 'James Wilson', 
      sharedWith: ['you@example.com'], 
      dateShared: '2025-09-28', 
      expiryDate: '2025-10-15', 
      accessLevel: 'view', 
      status: 'expired' 
    },
    { 
      id: 4, 
      title: 'Project Timeline Report', 
      owner: 'You', 
      sharedWith: ['team@example.com'], 
      dateShared: '2025-09-20', 
      expiryDate: '2025-10-20', 
      accessLevel: 'edit', 
      status: 'active' 
    }
  ];

  const mockShareTemplates: ShareTemplate[] = [
    { id: 1, name: 'Standard View Access', description: 'Read-only access for 30 days', lastUsed: '2025-10-18', usageCount: 12 },
    { id: 2, name: 'Team Collaboration', description: 'Edit access for 7 days', lastUsed: '2025-10-15', usageCount: 8 },
    { id: 3, name: 'Executive Report', description: 'Download access for 60 days', lastUsed: '2025-10-10', usageCount: 5 }
  ];

  const sharedReportsList = sharedReports || mockSharedReports;
  const shareTemplatesList = shareTemplates || mockShareTemplates;

  const breadcrumbs = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Tasks', href: '/tasks' },
    { title: 'Tools', href: '/tasks/tools' },
    { title: 'Share Reports', href: '/tasks/tools/share-reports' }
  ];

  const toggleReportSelection = (reportId: number) => {
    const newSelected = new Set(selectedReports);
    if (newSelected.has(reportId)) {
      newSelected.delete(reportId);
    } else {
      newSelected.add(reportId);
    }
    setSelectedReports(newSelected);
  };

  const selectAllReports = () => {
    const newSelected = new Set(selectedReports);
    sharedReportsList.forEach((report: SharedReport) => newSelected.add(report.id));
    setSelectedReports(newSelected);
  };

  const clearAllSelection = () => {
    setSelectedReports(new Set());
  };

  const handleBulkAction = () => {
    if (!bulkAction) return;
    
    // Handle bulk actions
    switch (bulkAction) {
      case 'revoke':
        // Implement revoke logic
        break;
      case 'extend':
        // Implement extend logic
        break;
      case 'export':
        // Implement export logic
        break;
    }
    
    clearAllSelection();
    setBulkAction('');
  };

  const handleShareReport = () => {
    // Simulate sharing
    alert(`Report "${reportTitle}" shared with ${shareEmail} with ${accessLevel} access`);
    setShowShareModal(false);
    setReportTitle('');
    setShareEmail('');
    setAccessLevel('view');
    setExpiryDate('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'expired': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getAccessColor = (access: string) => {
    switch (access) {
      case 'view': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'edit': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'download': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const filteredReports = sharedReportsList.filter((report: SharedReport) => {
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         report.owner.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    const matchesAccess = filterAccess === 'all' || report.accessLevel === filterAccess;
    
    return matchesSearch && matchesStatus && matchesAccess;
  });

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Share Reports - HRIS Rumah Sakit Mata" />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
        <div className="flex">
          <TaskSidebar 
            activeTab="share"
            myEmployee={myEmployee}
            auth={auth}
          />
          
          <div className="flex-1 relative container mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                  <Share2 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    Share Reports
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Share task reports with team members and external stakeholders
                  </p>
                </div>
              </div>
            </div>
            
            {/* Share Templates */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Share Templates</h2>
                  <button 
                    onClick={() => setShowShareModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share New Report
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {shareTemplatesList.map((template: ShareTemplate) => (
                    <div key={template.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:shadow-lg transition-shadow">
                      <h3 className="font-medium text-gray-900 dark:text-white mb-1">{template.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{template.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>Used {template.usageCount} times</span>
                        <span>Last used: {template.lastUsed}</span>
                      </div>
                      <button className="mt-3 w-full py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20">
                        Use Template
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Search and Filters */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
              <div className="p-6">
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search shared reports..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
                    />
                  </div>
                  <select 
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                  </select>
                  <select 
                    value={filterAccess}
                    onChange={(e) => setFilterAccess(e.target.value)}
                    className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                  >
                    <option value="all">All Access</option>
                    <option value="view">View Only</option>
                    <option value="edit">Edit</option>
                    <option value="download">Download</option>
                  </select>
                  <button className="px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 shadow-sm flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </button>
                </div>
                
                {/* Bulk Actions */}
                {selectedReports.size > 0 && (
                  <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                        {selectedReports.size} report{selectedReports.size !== 1 ? 's' : ''} selected
                      </span>
                      <button 
                        onClick={clearAllSelection}
                        className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Clear selection
                      </button>
                      <button 
                        onClick={selectAllReports}
                        className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Select all
                      </button>
                    </div>
                                                            
                    <div className="flex flex-wrap gap-2 items-center">
                      <select 
                        value={bulkAction}
                        onChange={(e) => setBulkAction(e.target.value)}
                        className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm min-w-[150px]"
                      >
                        <option value="">Choose action...</option>
                        <option value="revoke">Revoke Access</option>
                        <option value="extend">Extend Expiry</option>
                        <option value="export">Export Selected</option>
                      </select>
                      <button 
                        onClick={handleBulkAction}
                        disabled={!bulkAction}
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Shared Reports List */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Shared Reports</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {filteredReports.length} of {sharedReportsList.length} reports
                    </span>
                    <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <RefreshCw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {filteredReports.map((report: SharedReport) => {
                    const isSelected = selectedReports.has(report.id);
                    return (
                      <div 
                        key={report.id} 
                        className={`bg-gray-50 dark:bg-gray-700/30 rounded-xl border transition-all duration-200 ${
                          isSelected 
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                            : 'border-gray-200 dark:border-gray-600 hover:shadow-md'
                        }`}
                      >
                        <div className="p-5">
                          <div className="flex items-start gap-4">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleReportSelection(report.id)}
                              className="mt-1 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                            />
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div className="flex-1 min-w-0">
                                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                                    {report.title}
                                  </h3>
                                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                                    Shared by {report.owner}
                                  </p>
                                  
                                  <div className="flex flex-wrap items-center gap-3 mt-3">
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                                      <Eye className="h-3 w-3" />
                                      {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                                    </span>
                                    
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getAccessColor(report.accessLevel)}`}>
                                      <Settings className="h-3 w-3" />
                                      {report.accessLevel.charAt(0).toUpperCase() + report.accessLevel.slice(1)}
                                    </span>
                                    
                                    <span className="text-xs text-gray-500 dark:text-gray-400">
                                      Shared: {report.dateShared}
                                    </span>
                                    
                                    <span className="text-xs text-gray-500 dark:text-gray-400">
                                      Expires: {report.expiryDate}
                                    </span>
                                  </div>
                                  
                                  <div className="mt-3">
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Shared with:</p>
                                    <div className="flex flex-wrap gap-2">
                                      {report.sharedWith.map((email: string, index: number) => (
                                        <span key={index} className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300">
                                          <User className="h-3 w-3" />
                                          {email}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="flex items-center gap-2 ml-4">
                                  <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                                    <Eye className="h-4 w-4" />
                                  </button>
                                  <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                                    <Download className="h-4 w-4" />
                                  </button>
                                  <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {filteredReports.length === 0 && (
                  <div className="text-center py-12">
                    <Share2 className="h-12 w-12 text-gray-400 mx-auto" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mt-4">No shared reports found</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">
                      Try adjusting your search or filter criteria
                    </p>
                    <button
                      onClick={() => setShowShareModal(true)}
                      className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Share Your First Report
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Share Report Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">Share Report</h3>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Report Title</label>
                <input
                  type="text"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  placeholder="Enter report title"
                  className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Share With (Email)</label>
                <input
                  type="email"
                  value={shareEmail}
                  onChange={(e) => setShareEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Access Level</label>
                <select
                  value={accessLevel}
                  onChange={(e) => setAccessLevel(e.target.value as any)}
                  className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                >
                  <option value="view">View Only</option>
                  <option value="edit">Edit</option>
                  <option value="download">Download</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Expiry Date</label>
                <input
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3">
              <button
                onClick={() => setShowShareModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Cancel
              </button>
              <button
                onClick={handleShareReport}
                className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-green-600 rounded-md hover:from-blue-700 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Share Report
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}