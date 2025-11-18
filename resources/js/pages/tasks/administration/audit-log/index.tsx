import React, { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    History,
    Search,
    Filter,
    Calendar,
    User,
    FileText,
    Settings,
    AlertCircle,
    CheckCircle,
    XCircle,
    Download,
    Eye
} from 'lucide-react';

interface AuditLogEntry {
  id: number;
  userId: number;
  userName: string;
  action: string;
  resource: string;
  timestamp: string;
  ipAddress: string;
  userAgent: string;
  status: 'success' | 'failed' | 'warning';
  details?: string;
}

export default function AuditLogPage() {
  const { auth, myEmployee, auditLogs } = usePage().props as any;
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAction, setFilterAction] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDate, setFilterDate] = useState('');
  const [selectedLogs, setSelectedLogs] = useState<Set<number>>(new Set());
  const [bulkAction, setBulkAction] = useState('');
  const [showDetails, setShowDetails] = useState<number | null>(null);

  // Mock data if not provided
  const mockAuditLogs: AuditLogEntry[] = [
    { 
      id: 1, 
      userId: 1, 
      userName: 'Alex Thompson', 
      action: 'CREATE', 
      resource: 'Task', 
      timestamp: '2025-10-20 14:30:22', 
      ipAddress: '192.168.1.105', 
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/95.0.4638.69', 
      status: 'success',
      details: 'Created new task "Q4 Performance Review" with high priority'
    },
    { 
      id: 2, 
      userId: 2, 
      userName: 'Maria Garcia', 
      action: 'UPDATE', 
      resource: 'Task', 
      timestamp: '2025-10-20 13:45:17', 
      ipAddress: '192.168.1.112', 
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15', 
      status: 'success',
      details: 'Updated task status to "In Progress" for "Server Maintenance"'
    },
    { 
      id: 3, 
      userId: 3, 
      userName: 'James Wilson', 
      action: 'DELETE', 
      resource: 'Task', 
      timestamp: '2025-10-20 12:20:05', 
      ipAddress: '192.168.1.87', 
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Firefox/94.0', 
      status: 'failed',
      details: 'Attempted to delete task "Budget Planning" but was denied due to permissions'
    },
    { 
      id: 4, 
      userId: 1, 
      userName: 'Alex Thompson', 
      action: 'LOGIN', 
      resource: 'Authentication', 
      timestamp: '2025-10-20 09:15:33', 
      ipAddress: '192.168.1.105', 
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/95.0.4638.69', 
      status: 'success'
    },
    { 
      id: 5, 
      userId: 4, 
      userName: 'Sarah Johnson', 
      action: 'EXPORT', 
      resource: 'Report', 
      timestamp: '2025-10-20 08:42:11', 
      ipAddress: '192.168.1.201', 
      userAgent: 'Mozilla/5.0 (X11; Linux x86_64) Chrome/95.0.4638.69', 
      status: 'success',
      details: 'Exported "Employee Productivity Report" as PDF'
    },
    { 
      id: 6, 
      userId: 5, 
      userName: 'Michael Chen', 
      action: 'UPDATE', 
      resource: 'Profile', 
      timestamp: '2025-10-19 17:30:45', 
      ipAddress: '192.168.1.156', 
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) Mobile/15E148 Safari/604.1', 
      status: 'success',
      details: 'Updated contact information and profile picture'
    },
    { 
      id: 7, 
      userId: 2, 
      userName: 'Maria Garcia', 
      action: 'ASSIGN', 
      resource: 'Task', 
      timestamp: '2025-10-19 16:15:28', 
      ipAddress: '192.168.1.112', 
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15', 
      status: 'success',
      details: 'Assigned task "Training Program Update" to Lisa Chen'
    },
    { 
      id: 8, 
      userId: 6, 
      userName: 'Lisa Chen', 
      action: 'COMMENT', 
      resource: 'Task', 
      timestamp: '2025-10-19 14:22:51', 
      ipAddress: '192.168.1.93', 
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Edge/95.0.1020.44', 
      status: 'success',
      details: 'Added comment to task "Training Program Update": "Completed initial draft"'
    }
  ];

  const auditLogsList = auditLogs || mockAuditLogs;

  const breadcrumbs = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Tasks', href: '/tasks' },
    { title: 'Administration', href: '/tasks/administration' },
    { title: 'Audit Log', href: '/tasks/administration/audit-log' }
  ];

  const toggleLogSelection = (logId: number) => {
    const newSelected = new Set(selectedLogs);
    if (newSelected.has(logId)) {
      newSelected.delete(logId);
    } else {
      newSelected.add(logId);
    }
    setSelectedLogs(newSelected);
  };

  const selectAllLogs = () => {
    const newSelected = new Set(selectedLogs);
    auditLogsList.forEach((log: AuditLogEntry) => newSelected.add(log.id));
    setSelectedLogs(newSelected);
  };

  const clearAllSelection = () => {
    setSelectedLogs(new Set());
  };

  const handleBulkAction = () => {
    if (!bulkAction) return;
    
    // Handle bulk actions
    switch (bulkAction) {
      case 'export':
        // Implement export logic
        break;
      case 'delete':
        // Implement delete logic
        break;
    }
    
    clearAllSelection();
    setBulkAction('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'failed': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'warning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'CREATE': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'UPDATE': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'DELETE': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'LOGIN': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'EXPORT': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400';
      case 'ASSIGN': return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400';
      case 'COMMENT': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const filteredLogs = auditLogsList.filter((log: AuditLogEntry) => {
    const matchesSearch = log.userName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.resource.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAction = filterAction === 'all' || log.action === filterAction;
    const matchesStatus = filterStatus === 'all' || log.status === filterStatus;
    const matchesDate = !filterDate || log.timestamp.startsWith(filterDate);
    
    return matchesSearch && matchesAction && matchesStatus && matchesDate;
  });

  // Get unique actions for filter dropdown
  const uniqueActions = Array.from(new Set(auditLogsList.map((log: AuditLogEntry) => log.action))) as string[];

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Audit Log - HRIS Rumah Sakit Mata" />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
        <div className="flex">
          <TaskSidebar 
            activeTab="audit_log"
            myEmployee={myEmployee}
            auth={auth}
          />
          
          <div className="flex-1 relative container mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                  <History className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    Audit Log
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Track all system activities and user actions
                  </p>
                </div>
              </div>
            </div>
            
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">{auditLogsList.length}</span>
                </div>
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Activities</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">All recorded actions</p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {auditLogsList.filter((log: AuditLogEntry) => log.status === 'success').length}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Successful</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Completed actions</p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                    <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                  </div>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {auditLogsList.filter((log: AuditLogEntry) => log.status === 'failed').length}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Failed</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Denied or error actions</p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <User className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {new Set(auditLogsList.map((log: AuditLogEntry) => log.userId)).size}
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Active Users</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Users with activity</p>
              </div>
            </div>
            
            {/* Search and Filters */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                  <div className="relative md:col-span-2">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search by user, action, or resource..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
                    />
                  </div>
                  <select 
                    value={filterAction}
                    onChange={(e) => setFilterAction(e.target.value)}
                    className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
                  >
                    <option value="all">All Actions</option>
                    {uniqueActions.map((action: string) => (
                      <option key={action} value={action}>{action}</option>
                    ))}
                  </select>
                  <select 
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="success">Success</option>
                    <option value="failed">Failed</option>
                    <option value="warning">Warning</option>
                  </select>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="date"
                      value={filterDate}
                      onChange={(e) => setFilterDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
                    />
                  </div>
                </div>
                
                {/* Bulk Actions */}
                {selectedLogs.size > 0 && (
                  <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                        {selectedLogs.size} log{selectedLogs.size !== 1 ? 's' : ''} selected
                      </span>
                      <button 
                        onClick={clearAllSelection}
                        className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Clear selection
                      </button>
                      <button 
                        onClick={selectAllLogs}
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
                        <option value="export">Export Selected</option>
                        <option value="delete">Delete Selected</option>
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

            {/* Audit Logs List */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Activity Log</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {filteredLogs.length} of {auditLogsList.length} entries
                    </span>
                    <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {filteredLogs.map((log: AuditLogEntry) => {
                    const isSelected = selectedLogs.has(log.id);
                    const isExpanded = showDetails === log.id;
                    return (
                      <div 
                        key={log.id} 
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
                              onChange={() => toggleLogSelection(log.id)}
                              className="mt-1 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                            />
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-3 mb-2">
                                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white font-bold">
                                      {log.userName.charAt(0)}
                                    </div>
                                    <div>
                                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        {log.userName}
                                      </h3>
                                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                                        {log.action} {log.resource}
                                      </p>
                                    </div>
                                  </div>
                                  
                                  <div className="flex flex-wrap items-center gap-3 mt-3">
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(log.status)}`}>
                                      <CheckCircle className="h-3 w-3" />
                                      {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                                    </span>
                                    
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getActionColor(log.action)}`}>
                                      <Settings className="h-3 w-3" />
                                      {log.action}
                                    </span>
                                    
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300">
                                      <Calendar className="h-3 w-3" />
                                      {log.timestamp}
                                    </span>
                                    
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300">
                                      {log.ipAddress}
                                    </span>
                                  </div>
                                  
                                  {isExpanded && (
                                    <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                      <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Details</h4>
                                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                                        {log.details || 'No additional details available for this action.'}
                                      </p>
                                      <div className="text-xs text-gray-500 dark:text-gray-400">
                                        <p>User Agent: {log.userAgent}</p>
                                      </div>
                                    </div>
                                  )}
                                </div>
                                
                                <div className="flex items-center gap-2 ml-4">
                                  <button 
                                    onClick={() => setShowDetails(isExpanded ? null : log.id)}
                                    className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                  >
                                    <Eye className="h-4 w-4" />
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
                
                {filteredLogs.length === 0 && (
                  <div className="text-center py-12">
                    <History className="h-12 w-12 text-gray-400 mx-auto" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mt-4">No audit logs found</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">
                      Try adjusting your search or filter criteria
                    </p>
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