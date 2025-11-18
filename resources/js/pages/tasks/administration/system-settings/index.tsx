import React, { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import {
    Settings,
    Bell,
    Mail,
    Shield,
    Database,
    Cloud,
    Monitor,
    Smartphone,
    Tablet,
    Save,
    RefreshCw,
    AlertCircle,
    CheckCircle,
    XCircle,
    Eye,
    EyeOff,
    Key,
    Users,
    Building
} from 'lucide-react';

interface SystemSetting {
  id: number;
  name: string;
  value: string | boolean;
  category: string;
  description: string;
  type: 'boolean' | 'text' | 'number' | 'select';
  options?: string[];
}

export default function SystemSettingsPage() {
  const { auth, myEmployee, systemSettings } = usePage().props as any;
  const [activeTab, setActiveTab] = useState('general');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Mock data if not provided
  const mockSystemSettings: SystemSetting[] = [
    // General Settings
    { id: 1, name: 'site_name', value: 'HRIS Rumah Sakit Mata', category: 'general', description: 'The name of your application', type: 'text' },
    { id: 2, name: 'site_description', value: 'Human Resource Information System for Hospital', category: 'general', description: 'A brief description of your application', type: 'text' },
    { id: 3, name: 'timezone', value: 'Asia/Jakarta', category: 'general', description: 'Default timezone for the application', type: 'select', options: ['Asia/Jakarta', 'UTC', 'America/New_York', 'Europe/London'] },
    { id: 4, name: 'language', value: 'en', category: 'general', description: 'Default language for the application', type: 'select', options: ['en', 'id', 'es', 'fr'] },
    { id: 5, name: 'maintenance_mode', value: false, category: 'general', description: 'Enable maintenance mode', type: 'boolean' },
    
    // Email Settings
    { id: 6, name: 'mail_driver', value: 'smtp', category: 'email', description: 'Mail driver to use', type: 'select', options: ['smtp', 'mail', 'sendmail'] },
    { id: 7, name: 'mail_host', value: 'smtp.example.com', category: 'email', description: 'SMTP host', type: 'text' },
    { id: 8, name: 'mail_port', value: '587', category: 'email', description: 'SMTP port', type: 'number' },
    { id: 9, name: 'mail_username', value: 'noreply@example.com', category: 'email', description: 'SMTP username', type: 'text' },
    { id: 10, name: 'mail_password', value: 'secret', category: 'email', description: 'SMTP password', type: 'text' },
    { id: 11, name: 'mail_encryption', value: 'tls', category: 'email', description: 'Mail encryption method', type: 'select', options: ['tls', 'ssl', 'null'] },
    
    // Notification Settings
    { id: 12, name: 'email_notifications', value: true, category: 'notifications', description: 'Enable email notifications', type: 'boolean' },
    { id: 13, name: 'slack_notifications', value: false, category: 'notifications', description: 'Enable Slack notifications', type: 'boolean' },
    { id: 14, name: 'push_notifications', value: true, category: 'notifications', description: 'Enable push notifications', type: 'boolean' },
    { id: 15, name: 'notification_frequency', value: 'immediate', category: 'notifications', description: 'How often to send notifications', type: 'select', options: ['immediate', 'hourly', 'daily'] },
    
    // Security Settings
    { id: 16, name: 'password_min_length', value: '8', category: 'security', description: 'Minimum password length', type: 'number' },
    { id: 17, name: 'password_require_numbers', value: true, category: 'security', description: 'Require numbers in passwords', type: 'boolean' },
    { id: 18, name: 'password_require_symbols', value: true, category: 'security', description: 'Require symbols in passwords', type: 'boolean' },
    { id: 19, name: 'two_factor_auth', value: false, category: 'security', description: 'Enable two-factor authentication', type: 'boolean' },
    { id: 20, name: 'session_timeout', value: '30', category: 'security', description: 'Session timeout in minutes', type: 'number' },
    
    // Task Settings
    { id: 21, name: 'default_task_priority', value: 'medium', category: 'tasks', description: 'Default priority for new tasks', type: 'select', options: ['low', 'medium', 'high', 'urgent'] },
    { id: 22, name: 'auto_archive_completed', value: true, category: 'tasks', description: 'Automatically archive completed tasks', type: 'boolean' },
    { id: 23, name: 'task_reminder_days', value: '1', category: 'tasks', description: 'Days before due date to send reminders', type: 'number' },
    { id: 24, name: 'max_file_upload_size', value: '10', category: 'tasks', description: 'Maximum file upload size in MB', type: 'number' },
  ];

  const settingsList = systemSettings || mockSystemSettings;
  const [settings, setSettings] = useState<Record<string, string | boolean>>(
    settingsList.reduce((acc: Record<string, string | boolean>, setting: SystemSetting) => {
      acc[setting.name] = setting.value;
      return acc;
    }, {} as Record<string, string | boolean>)
  );

  const breadcrumbs = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Tasks', href: '/tasks' },
    { title: 'Administration', href: '/tasks/administration' },
    { title: 'System Settings', href: '/tasks/administration/system-settings' }
  ];

  const handleSettingChange = (name: string, value: string | boolean) => {
    setSettings({
      ...settings,
      [name]: value
    });
  };

  const handleSaveSettings = () => {
    // Simulate saving settings
    console.log('Saving settings:', settings);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const groupedSettings = settingsList.reduce((acc: Record<string, SystemSetting[]>, setting: SystemSetting) => {
    if (!acc[setting.category]) {
      acc[setting.category] = [];
    }
    acc[setting.category].push(setting);
    return acc;
  }, {});

  const tabs = [
    { id: 'general', name: 'General', icon: <Settings className="h-4 w-4" /> },
    { id: 'email', name: 'Email', icon: <Mail className="h-4 w-4" /> },
    { id: 'notifications', name: 'Notifications', icon: <Bell className="h-4 w-4" /> },
    { id: 'security', name: 'Security', icon: <Shield className="h-4 w-4" /> },
    { id: 'tasks', name: 'Tasks', icon: <Monitor className="h-4 w-4" /> },
  ];

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="System Settings - HRIS Rumah Sakit Mata" />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
        <div className="flex">
          <TaskSidebar 
            activeTab="system_settings"
            myEmployee={myEmployee}
            auth={auth}
          />
          
          <div className="flex-1 relative container mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                  <Settings className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                    System Settings
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    Configure application-wide settings
                  </p>
                </div>
              </div>
            </div>
            
            {/* Success Message */}
            {showSuccess && (
              <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800 flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-green-800 dark:text-green-200">Settings saved successfully!</span>
                <button 
                  onClick={() => setShowSuccess(false)}
                  className="ml-auto text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
                >
                  <XCircle className="h-5 w-5" />
                </button>
              </div>
            )}
            
            {/* Settings Tabs */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="flex space-x-8 px-6" aria-label="Tabs">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                        activeTab === tab.id
                          ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                      }`}
                    >
                      {tab.icon}
                      {tab.name}
                    </button>
                  ))}
                </nav>
              </div>
              
              <div className="p-6">
                <form onSubmit={(e) => { e.preventDefault(); handleSaveSettings(); }}>
                  <div className="space-y-6">
                    {groupedSettings[activeTab] && groupedSettings[activeTab].map((setting: SystemSetting) => (
                      <div key={setting.id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0 last:pb-0">
                        <div className="flex items-start">
                          <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                              {setting.name.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                            </label>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                              {setting.description}
                            </p>
                            
                            {setting.type === 'boolean' && (
                              <div className="flex items-center">
                                <button
                                  type="button"
                                  onClick={() => handleSettingChange(setting.name, !settings[setting.name])}
                                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                                    settings[setting.name] 
                                      ? 'bg-indigo-600' 
                                      : 'bg-gray-200 dark:bg-gray-600'
                                  }`}
                                  role="switch"
                                >
                                  <span
                                    aria-hidden="true"
                                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                      settings[setting.name] ? 'translate-x-5' : 'translate-x-0'
                                    }`}
                                  />
                                </button>
                                <span className="ml-3 text-sm text-gray-700 dark:text-gray-300">
                                  {settings[setting.name] ? 'Enabled' : 'Disabled'}
                                </span>
                              </div>
                            )}
                            
                            {setting.type === 'text' && setting.name.includes('password') && (
                              <div className="relative">
                                <input
                                  type={showPassword ? 'text' : 'password'}
                                  value={settings[setting.name] as string}
                                  onChange={(e) => handleSettingChange(setting.name, e.target.value)}
                                  className="w-full max-w-md rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowPassword(!showPassword)}
                                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                >
                                  {showPassword ? (
                                    <EyeOff className="h-5 w-5 text-gray-400" />
                                  ) : (
                                    <Eye className="h-5 w-5 text-gray-400" />
                                  )}
                                </button>
                              </div>
                            )}
                            
                            {setting.type === 'text' && !setting.name.includes('password') && (
                              <input
                                type="text"
                                value={settings[setting.name] as string}
                                onChange={(e) => handleSettingChange(setting.name, e.target.value)}
                                className="w-full max-w-md rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                              />
                            )}
                            
                            {setting.type === 'number' && (
                              <input
                                type="number"
                                value={settings[setting.name] as string}
                                onChange={(e) => handleSettingChange(setting.name, e.target.value)}
                                className="w-full max-w-md rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                              />
                            )}
                            
                            {setting.type === 'select' && setting.options && (
                              <select
                                value={settings[setting.name] as string}
                                onChange={(e) => handleSettingChange(setting.name, e.target.value)}
                                className="w-full max-w-md rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                              >
                                {setting.options.map((option) => (
                                  <option key={option} value={option}>
                                    {option}
                                  </option>
                                ))}
                              </select>
                            )}
                          </div>
                          
                          <div className="ml-4">
                            {setting.category === 'security' && (
                              <Shield className="h-5 w-5 text-orange-500" />
                            )}
                            {setting.category === 'email' && (
                              <Mail className="h-5 w-5 text-blue-500" />
                            )}
                            {setting.category === 'notifications' && (
                              <Bell className="h-5 w-5 text-purple-500" />
                            )}
                            {setting.category === 'tasks' && (
                              <Monitor className="h-5 w-5 text-green-500" />
                            )}
                            {setting.category === 'general' && (
                              <Settings className="h-5 w-5 text-gray-500" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        // Reset to original values
                        setSettings(
                          settingsList.reduce((acc: Record<string, string | boolean>, setting: SystemSetting) => {
                            acc[setting.name] = setting.value;
                            return acc;
                          }, {} as Record<string, string | boolean>)
                        );
                      }}
                      className="mr-3 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Reset
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save Settings
                    </button>
                  </div>
                </form>
              </div>
            </div>
            
            {/* System Information */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">System Information</h2>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                        <Monitor className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">Application</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Version 2.1.0</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <p>Last updated: October 20, 2025</p>
                      <p>Status: <span className="text-green-600 dark:text-green-400">Operational</span></p>
                    </div>
                  </div>
                  
                  <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                        <Database className="h-5 w-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">Database</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">MySQL 8.0</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <p>Size: 2.4 GB</p>
                      <p>Tables: 42</p>
                    </div>
                  </div>
                  
                  <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                        <Cloud className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">Server</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Ubuntu 20.04</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <p>Uptime: 45 days</p>
                      <p>Load: 0.24, 0.18, 0.15</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}