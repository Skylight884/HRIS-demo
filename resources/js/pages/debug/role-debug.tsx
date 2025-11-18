import React from 'react';
import { usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

export default function RoleDebug() {
    const { auth } = usePage().props as any;
    const user = auth?.user;

    return (
        <AppLayout>
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h1 className="text-2xl font-bold text-gray-900 mb-6">Role Debug Information</h1>
                        
                        <div className="space-y-4">
                            <div className="border border-gray-200 rounded-lg p-4">
                                <h2 className="text-lg font-semibold text-gray-800 mb-2">User Information</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600">Name</p>
                                        <p className="font-medium">{user?.name || 'Not available'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Email</p>
                                        <p className="font-medium">{user?.email || 'Not available'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Role</p>
                                        <p className="font-medium">{user?.role || 'Not available'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">User ID</p>
                                        <p className="font-medium">{user?.id || 'Not available'}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="border border-gray-200 rounded-lg p-4">
                                <h2 className="text-lg font-semibold text-gray-800 mb-2">Role-Based Access</h2>
                                <div className="space-y-2">
                                    <div className="flex items-center">
                                        <div className={`w-3 h-3 rounded-full mr-2 ${user?.role === 'admin' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                        <span>Admin Access: {user?.role === 'admin' ? 'Yes' : 'No'}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <div className={`w-3 h-3 rounded-full mr-2 ${user?.role === 'hr' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                        <span>HR Access: {user?.role === 'hr' ? 'Yes' : 'No'}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <div className={`w-3 h-3 rounded-full mr-2 ${user?.role === 'manager' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                        <span>Manager Access: {user?.role === 'manager' ? 'Yes' : 'No'}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <div className={`w-3 h-3 rounded-full mr-2 ${user?.role === 'director' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                        <span>Director Access: {user?.role === 'director' ? 'Yes' : 'No'}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="border border-gray-200 rounded-lg p-4">
                                <h2 className="text-lg font-semibold text-gray-800 mb-2">Expected Menu Access</h2>
                                <p className="text-gray-600">
                                    {user?.role === 'director' 
                                        ? 'As a director, you should have access to the full Task Management system including: My Tasks, Assigned by Me, Department Tasks, All Tasks, Task Templates, Task Calendar, Reports, and Notifications.' 
                                        : 'Your role does not match expected director role.'}
                                </p>
                            </div>

                            <div className="border border-gray-200 rounded-lg p-4">
                                <h2 className="text-lg font-semibold text-gray-800 mb-2">Troubleshooting Steps</h2>
                                <ol className="list-decimal list-inside space-y-2 text-gray-600">
                                    <li>Try refreshing the page to ensure the latest user data is loaded</li>
                                    <li>Clear your browser cache and cookies for this site</li>
                                    <li>Log out and log back in to refresh your session</li>
                                    <li>If the issue persists, contact system administrator to verify your role assignment</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}