import React, { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    Shield,
    User,
    Users,
    Building,
    Search,
    Filter,
    Plus,
    Edit,
    Trash2,
    Check,
    X,
    Eye,
    EyeOff,
    Key,
    Settings,
    RefreshCw
} from 'lucide-react';

interface Permission {
  id: number;
  name: string;
  description: string;
  category: string;
}

interface UserRole {
  id: number;
  name: string;
  description: string;
  permissions: number[];
  userCount: number;
  status: 'active' | 'inactive';
}

interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  permissions: string[];
  status: 'active' | 'inactive';
}

export default function UserPermissionsPage() {
  const { auth, myEmployee, userRoles, employees, permissions } = usePage().props as any;
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState<Set<number>>(new Set());
  const [bulkAction, setBulkAction] = useState('');
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingRole, setEditingRole] = useState<UserRole | null>(null);
  const [roleName, setRoleName] = useState('');
  const [roleDescription, setRoleDescription] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<number[]>([]);

  // Mock data if not provided
  const mockPermissions: Permission[] = [
    { id: 1, name: 'View Tasks', description: 'Ability to view task details', category: 'Tasks' },
    { id: 2, name: 'Create Tasks', description: 'Ability to create new tasks', category: 'Tasks' },
    { id: 3, name: 'Edit Tasks', description: 'Ability to modify existing tasks', category: 'Tasks' },
    { id: 4, name: 'Delete Tasks', description: 'Ability to delete tasks', category: 'Tasks' },
    { id: 5, name: 'Assign Tasks', description: 'Ability to assign tasks to others', category: 'Tasks' },
    { id: 6, name: 'View Reports', description: 'Ability to view performance reports', category: 'Reports' },
    { id: 7, name: 'Export Reports', description: 'Ability to export reports', category: 'Reports' },
    { id: 8, name: 'Manage Users', description: 'Ability to manage user accounts', category: 'Administration' },
    { id: 9, name: 'Manage Roles', description: 'Ability to manage user roles', category: 'Administration' },
    { id: 10, name: 'System Settings', description: 'Ability to modify system settings', category: 'Administration' },
  ];

  const mockUserRoles: UserRole[] = [
    { id: 1, name: 'Administrator', description: 'Full access to all system features', permissions: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], userCount: 3, status: 'active' },
    { id: 2, name: 'Manager', description: 'Can manage tasks and view reports', permissions: [1, 2, 3, 5, 6], userCount: 12, status: 'active' },
    { id: 3, name: 'Employee', description: 'Can view and update assigned tasks', permissions: [1, 3], userCount: 45, status: 'active' },
    { id: 4, name: 'HR Specialist', description: 'Can manage employee tasks and reports', permissions: [1, 2, 3, 4, 5, 6, 7], userCount: 5, status: 'active' },
  ];

  const mockEmployees: Employee[] = [
    { id: 1, name: 'Alex Thompson', email: 'alex@example.com', department: 'IT', role: 'Administrator', permissions: ['View Tasks', 'Create Tasks', 'Edit Tasks'], status: 'active' },
    { id: 2, name: 'Maria Garcia', email: 'maria@example.com', department: 'Marketing', role: 'Manager', permissions: ['View Tasks', 'Create Tasks', 'Assign Tasks'], status: 'active' },
    { id: 3, name: 'James Wilson', email: 'james@example.com', department: 'Finance', role: 'Employee', permissions: ['View Tasks'], status: 'active' },
    { id: 4, name: 'Sarah Johnson', email: 'sarah@example.com', department: 'HR', role: 'HR Specialist', permissions: ['View Tasks', 'Create Tasks', 'Edit Tasks', 'View Reports'], status: 'active' },
    { id: 5, name: 'Michael Chen', email: 'michael@example.com', department: 'Operations', role: 'Employee', permissions: ['View Tasks'], status: 'inactive' },
  ];

  const permissionsList = permissions || mockPermissions;
  const userRolesList = userRoles || mockUserRoles;
  const employeesList = employees || mockEmployees;

  const breadcrumbs = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Tasks', href: '/tasks' },
    { title: 'Administration', href: '/tasks/administration' },
    { title: 'User Permissions', href: '/tasks/administration/user-permissions' }
  ];

  const toggleUserSelection = (userId: number) => {
    const newSelected = new Set(selectedUsers);
    if (newSelected.has(userId)) {
      newSelected.delete(userId);
    } else {
      newSelected.add(userId);
    }
    setSelectedUsers(newSelected);
  };

  const selectAllUsers = () => {
    const newSelected = new Set(selectedUsers);
    employeesList.forEach((employee: Employee) => newSelected.add(employee.id));
    setSelectedUsers(newSelected);
  };

  const clearAllSelection = () => {
    setSelectedUsers(new Set());
  };

  const handleBulkAction = () => {
    if (!bulkAction) return;
    
    // Handle bulk actions
    switch (bulkAction) {
      case 'activate':
        // Implement activate logic
        break;
      case 'deactivate':
        // Implement deactivate logic
        break;
      case 'delete':
        // Implement delete logic
        break;
    }
    
    clearAllSelection();
    setBulkAction('');
  };

  const handleCreateRole = () => {
    // Simulate role creation
    alert(`Role "${roleName}" created successfully!`);
    setShowRoleModal(false);
    setRoleName('');
    setRoleDescription('');
    setSelectedPermissions([]);
  };

  const handleEditRole = (role: UserRole) => {
    setEditingRole(role);
    setRoleName(role.name);
    setRoleDescription(role.description);
    setSelectedPermissions(role.permissions);
    setShowRoleModal(true);
  };

  const handleUpdateRole = () => {
    // Simulate role update
    alert(`Role "${roleName}" updated successfully!`);
    setShowRoleModal(false);
    setEditingRole(null);
    setRoleName('');
    setRoleDescription('');
    setSelectedPermissions([]);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'inactive': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Administrator': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Manager': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'HR Specialist': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const filteredEmployees = employeesList.filter((employee: Employee) => {
    const matchesSearch = employee.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         employee.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         employee.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === 'all' || employee.role === filterRole;
    const matchesStatus = filterStatus === 'all' || employee.status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const groupedPermissions = permissionsList.reduce((acc: Record<string, Permission[]>, permission: Permission) => {
    if (!acc[permission.category]) {
      acc[permission.category] = [];
    }
    acc[permission.category].push(permission);
    return acc;
  }, {});

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="User Permissions - HRIS Rumah Sakit Mata" />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
        <div className="flex">
          <TaskSidebar 
            activeTab="user_permissions"
            myEmployee={myEmployee}
            auth={auth}
          />
          
          <div className="flex-1 relative container mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    User Permissions
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Manage user roles and permissions
                  </p>
                </div>
              </div>
            </div>
            
            {/* Roles Overview */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">User Roles</h2>
                  <button 
                    onClick={() => {
                      setEditingRole(null);
                      setRoleName('');
                      setRoleDescription('');
                      setSelectedPermissions([]);
                      setShowRoleModal(true);
                    }}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create Role
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {userRolesList.map((role: UserRole) => (
                    <div key={role.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-gray-900 dark:text-white">{role.name}</h3>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(role.status)}`}>
                          {role.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{role.description}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3">
                        <span>{role.userCount} users</span>
                        <span>{role.permissions.length} permissions</span>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleEditRole(role)}
                          className="flex-1 py-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        >
                          Edit
                        </button>
                        <button className="flex-1 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 border border-red-200 dark:border-red-800 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20">
                          Delete
                        </button>
                      </div>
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
                      placeholder="Search users..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
                    />
                  </div>
                  <select 
                    value={filterRole}
                    onChange={(e) => setFilterRole(e.target.value)}
                    className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                  >
                    <option value="all">All Roles</option>
                    {userRolesList.map((role: UserRole) => (
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
                  <select 
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                  <button className="px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 shadow-sm flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                  </button>
                </div>
                
                {/* Bulk Actions */}
                {selectedUsers.size > 0 && (
                  <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                        {selectedUsers.size} user{selectedUsers.size !== 1 ? 's' : ''} selected
                      </span>
                      <button 
                        onClick={clearAllSelection}
                        className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Clear selection
                      </button>
                      <button 
                        onClick={selectAllUsers}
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
                        <option value="activate">Activate Selected</option>
                        <option value="deactivate">Deactivate Selected</option>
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

            {/* Users List */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Users</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {filteredEmployees.length} of {employeesList.length} users
                    </span>
                    <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <RefreshCw className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {filteredEmployees.map((employee: Employee) => {
                    const isSelected = selectedUsers.has(employee.id);
                    return (
                      <div 
                        key={employee.id} 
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
                              onChange={() => toggleUserSelection(employee.id)}
                              className="mt-1 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                            />
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-3 mb-2">
                                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white font-bold">
                                      {employee.name.charAt(0)}
                                    </div>
                                    <div>
                                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        {employee.name}
                                      </h3>
                                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                                        {employee.email}
                                      </p>
                                    </div>
                                  </div>
                                  
                                  <div className="flex flex-wrap items-center gap-3 mt-3">
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
                                      {employee.status.charAt(0).toUpperCase() + employee.status.slice(1)}
                                    </span>
                                    
                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(employee.role)}`}>
                                      <Shield className="h-3 w-3" />
                                      {employee.role}
                                    </span>
                                    
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300">
                                      <Building className="h-3 w-3" />
                                      {employee.department}
                                    </span>
                                  </div>
                                  
                                  <div className="mt-3">
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Permissions:</p>
                                    <div className="flex flex-wrap gap-2">
                                      {employee.permissions.map((permission, index) => (
                                        <span key={index} className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300">
                                          <Key className="h-3 w-3" />
                                          {permission}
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
                                    <Edit className="h-4 w-4" />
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
                
                {filteredEmployees.length === 0 && (
                  <div className="text-center py-12">
                    <Shield className="h-12 w-12 text-gray-400 mx-auto" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mt-4">No users found</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">
                      Try adjusting your search or filter criteria
                    </p>
                    <button
                      onClick={() => setShowUserModal(true)}
                      className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Add New User
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Role Management Modal */}
      {showRoleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                {editingRole ? 'Edit Role' : 'Create New Role'}
              </h3>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role Name</label>
                <input
                  type="text"
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  placeholder="Enter role name"
                  className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                <textarea
                  value={roleDescription}
                  onChange={(e) => setRoleDescription(e.target.value)}
                  placeholder="Enter role description"
                  rows={3}
                  className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Permissions</label>
                <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 max-h-60 overflow-y-auto">
                  {Object.entries(groupedPermissions).map(([category, perms]) => (
                    <div key={category} className="mb-4 last:mb-0">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">{category}</h4>
                      <div className="space-y-2">
                        {(perms as Permission[]).map((permission) => (
                          <div key={permission.id} className="flex items-center">
                            <input
                              type="checkbox"
                              id={`permission-${permission.id}`}
                              checked={selectedPermissions.includes(permission.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedPermissions([...selectedPermissions, permission.id]);
                                } else {
                                  setSelectedPermissions(selectedPermissions.filter(id => id !== permission.id));
                                }
                              }}
                              className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                            />
                            <label htmlFor={`permission-${permission.id}`} className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                              {permission.name}
                              <p className="text-xs text-gray-500 dark:text-gray-400">{permission.description}</p>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowRoleModal(false);
                  setEditingRole(null);
                  setRoleName('');
                  setRoleDescription('');
                  setSelectedPermissions([]);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Cancel
              </button>
              <button
                onClick={editingRole ? handleUpdateRole : handleCreateRole}
                className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-green-600 rounded-md hover:from-blue-700 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                {editingRole ? 'Update Role' : 'Create Role'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}