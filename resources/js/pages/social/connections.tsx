import AppLayout from '@/layouts/app-layout';
import { Head, router, usePage } from '@inertiajs/react';
import { UserPlus, UserCheck, Search, Users } from 'lucide-react';
import { useState } from 'react';

export default function SocialConnections() {
    const { auth, users = [] } = usePage().props as any;
    const [searchTerm, setSearchTerm] = useState('');

    // Filter users based on search term
    const filteredUsers = users.filter((user: any) => 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (user.department && user.department.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleFollow = (userId: number) => {
        router.post(`/social/follow/${userId}`, {}, {
            preserveScroll: true,
            onSuccess: () => {
                // Reload the page to update follow status
                router.reload();
            },
        });
    };

    const handleUnfollow = (userId: number) => {
        router.post(`/social/unfollow/${userId}`, {}, {
            preserveScroll: true,
            onSuccess: () => {
                // Reload the page to update follow status
                router.reload();
            },
        });
    };

    return (
        <AppLayout>
            <Head title="Connections - Social Platform" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8 dark:from-[#1a2a3a] dark:to-[#2a3a4a]">
                <div className="container mx-auto max-w-4xl px-4">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">Connections</h1>
                        <p className="text-gray-600 dark:text-gray-300">
                            Discover and connect with colleagues across the hospital
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="mb-6">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search colleagues by name or department..."
                                className="w-full rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-gray-900 placeholder-gray-500 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Users Grid */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredUsers.map((user: any) => (
                            <div 
                                key={user.id} 
                                className="rounded-2xl border border-blue-200/30 bg-white/80 p-5 shadow-xl dark:border-blue-700/30 dark:bg-slate-800/80"
                            >
                                <div className="flex flex-col items-center text-center">
                                    <img
                                        src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=0D8ABC&color=fff`}
                                        alt={user.name}
                                        className="mb-3 h-16 w-16 rounded-full"
                                    />
                                    <h3 className="font-semibold text-gray-900 dark:text-white">{user.name}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {user.department || 'Department not specified'}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                                        {user.position || 'Position not specified'}
                                    </p>
                                    
                                    {auth.user.id !== user.id && (
                                        <button
                                            onClick={() => {
                                                if (auth.followingIds && auth.followingIds.includes(user.id)) {
                                                    handleUnfollow(user.id);
                                                } else {
                                                    handleFollow(user.id);
                                                }
                                            }}
                                            className={`mt-4 flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition ${
                                                auth.followingIds && auth.followingIds.includes(user.id)
                                                    ? 'bg-gray-500 hover:bg-gray-600'
                                                    : 'bg-blue-500 hover:bg-blue-600'
                                            }`}
                                        >
                                            {auth.followingIds && auth.followingIds.includes(user.id) ? (
                                                <>
                                                    <UserCheck className="h-4 w-4" />
                                                    Unfollow
                                                </>
                                            ) : (
                                                <>
                                                    <UserPlus className="h-4 w-4" />
                                                    Follow
                                                </>
                                            )}
                                        </button>
                                    )}
                                    
                                    {auth.user.id === user.id && (
                                        <div className="mt-4 rounded-lg bg-blue-100 px-4 py-2 text-sm font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-200">
                                            You
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredUsers.length === 0 && (
                        <div className="rounded-2xl border border-blue-200/30 bg-white/80 p-8 text-center shadow-xl dark:border-blue-700/30 dark:bg-slate-800/80">
                            <Users className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">No users found</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-400">
                                Try adjusting your search terms to find what you're looking for.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}