import AppLayout from '@/layouts/app-layout';
import { Head, router, usePage } from '@inertiajs/react';
import {
    Award,
    BarChart3,
    Bookmark,
    Calendar,
    Camera,
    ChevronLeft,
    ChevronRight,
    Clock,
    Eye,
    FileText,
    Flag,
    Heart,
    MapPin,
    MessageCircle,
    MoreHorizontal,
    Plus,
    Send,
    Share2,
    ThumbsUp,
    Trash2,
    User,
    UserCheck,
    UserPlus,
    Users,
    Video,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

export default function SocialPlatform() {
    const { auth, posts: postsFromServer = [] } = usePage().props as any;
    // Allow all authenticated users to access the social platform
    const [posts, setPosts] = useState(postsFromServer);
    const [newPost, setNewPost] = useState('');
    const [selectedPhotos, setSelectedPhotos] = useState<File[]>([]);
    const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
    const [photoCaptions, setPhotoCaptions] = useState<string[]>([]);
    const [likeState, setLikeState] = useState<Record<number, boolean>>({});
    const [commentState, setCommentState] = useState<Record<string, string>>({});
    const [replyVisibility, setReplyVisibility] = useState<Record<string, boolean>>({});
    const [activeTab, setActiveTab] = useState<'all' | 'trending' | 'following'>('all');
    const [dropdownOpen, setDropdownOpen] = useState<Record<number, boolean>>({});
    const [reportModalOpen, setReportModalOpen] = useState<Record<number, boolean>>({});
    const [reportReason, setReportReason] = useState<Record<number, string>>({});
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState<Record<number, number>>({});

    useEffect(() => {
        setPosts(postsFromServer);
    }, [postsFromServer]);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Element;
            if (!target.closest('.dropdown-container')) {
                setDropdownOpen({});
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Check if user is authenticated
    if (!auth?.user) {
        return (
            <AppLayout>
                <Head title="Social Platform - HRIS" />
                <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-green-50 dark:from-[#1a2a3a] dark:to-[#2a3a4a]">
                    <div className="rounded-xl bg-white/80 p-8 text-center shadow-xl dark:bg-slate-800/80">
                        <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Access Restricted</h2>
                        <p className="text-gray-700 dark:text-gray-300">Please log in to access the social platform.</p>
                        <p className="mt-2 text-sm text-gray-500">No user session found.</p>
                    </div>
                </div>
            </AppLayout>
        );
    }

    const reloadFeed = () => router.reload({ only: ['posts'], preserveScroll: true } as any);

    const handlePost = () => {
        const content = newPost.trim();
        if (!content && selectedPhotos.length === 0) return;

        const formData = new FormData();
        if (content) formData.append('content', content);
        if (selectedPhotos.length > 0) {
            selectedPhotos.forEach((photo, index) => {
                formData.append('photos[]', photo);
                if (photoCaptions[index]) formData.append('photo_captions[]', photoCaptions[index]);
            });
        }

        // Add debugging
        console.log('Submitting post with:', {
            content,
            selectedPhotos: selectedPhotos.map((p) => ({ name: p.name, size: p.size, type: p.type })),
            photoCaptions,
        });

        // Debug FormData contents
        for (let [key, value] of formData.entries()) {
            console.log(`FormData ${key}:`, value);
        }

        router.post('/social', formData, {
            preserveScroll: true,
            onSuccess: () => {
                setNewPost('');
                setSelectedPhotos([]);
                setPhotoPreviews([]);
                setPhotoCaptions([]);
                reloadFeed();
            },
            onError: (errors: any) => {
                console.error('Post submission errors:', errors);
                // You can add user notification here
            },
        });
    };

    const handleLike = (postId: number) => {
        if (likeState[postId]) return;
        setLikeState((s) => ({ ...s, [postId]: true }));
        // optimistic update
        setPosts((prev: any) => prev.map((p: any) => (p.id === postId ? { ...p, likes: (p.likes || 0) + 1 } : p)));
        router.post(
            `/social/${postId}/like`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    reloadFeed();
                },
                onError: () => {
                    // Revert optimistic update on error
                    setPosts((prev: any) => prev.map((p: any) => (p.id === postId ? { ...p, likes: Math.max(0, (p.likes || 0) - 1) } : p)));
                },
            },
        );
    };

    const handlePhotoSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(event.target.files || []);
        console.log('Photo selection:', {
            filesCount: files.length,
            files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })),
        });

        if (files.length > 0) {
            setSelectedPhotos((prev) => [...prev, ...files]);
            files.forEach((file) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                    setPhotoPreviews((prev) => [...prev, e.target?.result as string]);
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removePhoto = (index: number) => {
        setSelectedPhotos((prev) => prev.filter((_, i) => i !== index));
        setPhotoPreviews((prev) => prev.filter((_, i) => i !== index));
        setPhotoCaptions((prev) => prev.filter((_, i) => i !== index));
    };

    const handleComment = (postId: number) => {
        const comment = commentState[postId]?.trim();
        if (!comment) return;

        router.post(
            `/social/${postId}/comment`,
            { content: comment },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setCommentState((s: any) => ({ ...s, [postId]: '' }));
                    reloadFeed();
                },
            },
        );
    };

    const toggleDropdown = (postId: number) => {
        setDropdownOpen((prev) => ({ ...prev, [postId]: !prev[postId] }));
    };

    const handleReport = (postId: number) => {
        const reason = reportReason[postId]?.trim();
        if (!reason) return;

        router.post(
            `/social/${postId}/report`,
            { reason },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setReportModalOpen((prev) => ({ ...prev, [postId]: false }));
                    setReportReason((prev) => ({ ...prev, [postId]: '' }));
                    reloadFeed();
                },
            },
        );
    };

    const handleDelete = (postId: number) => {
        if (confirm('Are you sure you want to delete this post?')) {
            router.delete(route('social.destroy', postId), {
                onSuccess: () => {
                    reloadFeed();
                },
            });
        }
    };

    const handleFollow = (userId: number) => {
        router.post(
            `/social/follow/${userId}`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    reloadFeed();
                },
            },
        );
    };

    const handleUnfollow = (userId: number) => {
        router.post(
            `/social/unfollow/${userId}`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    reloadFeed();
                },
            },
        );
    };

    const goToPreviousPhoto = (postId: number) => {
        setCurrentPhotoIndex((prev) => {
            const currentIndex = prev[postId] || 0;
            const post = posts.find((p: any) => p.id === postId);
            if (post && post.photos && post.photos.length > 1) {
                const newIndex = currentIndex === 0 ? post.photos.length - 1 : currentIndex - 1;
                return { ...prev, [postId]: newIndex };
            }
            return prev;
        });
    };

    const goToNextPhoto = (postId: number) => {
        setCurrentPhotoIndex((prev) => {
            const currentIndex = prev[postId] || 0;
            const post = posts.find((p: any) => p.id === postId);
            if (post && post.photos && post.photos.length > 1) {
                const newIndex = currentIndex === post.photos.length - 1 ? 0 : currentIndex + 1;
                return { ...prev, [postId]: newIndex };
            }
            return prev;
        });
    };

    const goToPhoto = (postId: number, photoIndex: number) => {
        setCurrentPhotoIndex((prev) => ({
            ...prev,
            [postId]: photoIndex,
        }));
    };

    const handleLikeComment = (commentId: number) => {
        router.post(
            `/social/comment/${commentId}/like`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    reloadFeed();
                },
            },
        );
    };

    const handleReplyToComment = (commentId: number, replyContent: string) => {
        if (!replyContent.trim()) return;

        router.post(
            `/social/comment/${commentId}/reply`,
            { content: replyContent },
            {
                preserveScroll: true,
                onSuccess: () => {
                    // Clear the reply input
                    setCommentState((prev) => ({ ...prev, [`reply-${commentId}`]: '' }));
                    reloadFeed();
                },
            },
        );
    };

    return (
        <AppLayout>
            <Head title="Social Platform - HRIS" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8 dark:from-[#1a2a3a] dark:to-[#2a3a4a]">
                <div className="container mx-auto max-w-7xl px-3 md:px-4">
                    {/* Header */}
                    <div className="mb-6 md:mb-8">
                        <h1 className="mb-2 text-2xl font-bold text-gray-900 md:text-4xl dark:text-white">Social Platform</h1>
                        <p className="text-base text-gray-600 md:text-lg dark:text-gray-300">
                            Connect, share, and collaborate with your hospital colleagues
                        </p>
                    </div>

                    {/* Mobile Navigation Menu */}
                    <div className="mb-6 lg:hidden">
                        <div className="rounded-2xl border border-blue-200/30 bg-white/80 p-4 shadow-xl dark:border-blue-700/30 dark:bg-slate-800/80">
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Access</h3>
                                <button className="text-blue-600 hover:text-blue-700 dark:text-blue-400">
                                    <Plus className="h-5 w-5" />
                                </button>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm text-white transition hover:bg-blue-700">
                                    <Camera className="h-4 w-4" />
                                    Photo
                                </button>
                                <button className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800">
                                    <Video className="h-4 w-4" />
                                    Video
                                </button>
                                <button className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800">
                                    <Calendar className="h-4 w-4" />
                                    Event
                                </button>
                                <button className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800">
                                    <FileText className="h-4 w-4" />
                                    Document
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-4">
                        {/* Left Sidebar - Statistics & Quick Actions */}
                        <div className="hidden space-y-6 lg:block">
                            {/* Platform Statistics */}
                            <div className="rounded-2xl border border-blue-200/30 bg-white/80 p-4 shadow-xl md:p-6 dark:border-blue-700/30 dark:bg-slate-800/80">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Platform Stats</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                                                <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900 dark:text-white">1,247</div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400">Active Users</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-semibold text-green-600 dark:text-green-400">+12%</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">This week</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                                                <MessageCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900 dark:text-white">5,621</div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400">Total Posts</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-semibold text-green-600 dark:text-green-400">+8%</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">This week</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30">
                                                <Heart className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                            </div>
                                            <div>
                                                <div className="font-semibold text-gray-900 dark:text-white">12.4K</div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400">Total Likes</div>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-semibold text-green-600 dark:text-green-400">+15%</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">This week</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Trending Topics */}
                            <div className="rounded-2xl border border-blue-200/30 bg-white/80 p-4 shadow-xl md:p-6 dark:border-blue-700/30 dark:bg-slate-800/80">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Trending Topics</h3>
                                <div className="space-y-3">
                                    {[
                                        { tag: '#HospitalUpdate', posts: '124 posts' },
                                        { tag: '#MedicalConference', posts: '89 posts' },
                                        { tag: '#TeamBuilding', posts: '67 posts' },
                                        { tag: '#NewHires', posts: '45 posts' },
                                        { tag: '#HealthTips', posts: '38 posts' },
                                    ].map((topic, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <span className="font-medium text-blue-600 hover:underline dark:text-blue-400">{topic.tag}</span>
                                            <span className="text-sm text-gray-500 dark:text-gray-400">{topic.posts}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Upcoming Events */}
                            <div className="rounded-2xl border border-blue-200/30 bg-white/80 p-4 shadow-xl md:p-6 dark:border-blue-700/30 dark:bg-slate-800/80">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Upcoming Events</h3>
                                <div className="space-y-4">
                                    {[
                                        {
                                            title: 'Annual Medical Conference',
                                            date: '2024-02-15',
                                            time: '09:00 AM',
                                            location: 'Main Auditorium',
                                        },
                                        {
                                            title: 'Team Building Workshop',
                                            date: '2024-02-20',
                                            time: '02:00 PM',
                                            location: 'Training Room A',
                                        },
                                        {
                                            title: 'Blood Donation Drive',
                                            date: '2024-02-25',
                                            time: '08:00 AM',
                                            location: 'Lobby Area',
                                        },
                                    ].map((event, index) => (
                                        <div key={index} className="border-l-4 border-blue-500 pl-4">
                                            <h4 className="font-semibold text-gray-900 dark:text-white">{event.title}</h4>
                                            <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="h-4 w-4" />
                                                    {event.date}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Clock className="h-4 w-4" />
                                                    {event.time}
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <MapPin className="h-4 w-4" />
                                                    {event.location}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="lg:col-span-2">
                            {/* Create Post */}
                            <div className="mb-6 rounded-2xl border border-blue-200/30 bg-white/80 p-4 shadow-xl md:p-6 dark:border-blue-700/30 dark:bg-slate-800/80">
                                <div className="flex gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-green-500 text-white">
                                        <User className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1">
                                        <textarea
                                            value={newPost}
                                            onChange={(e) => setNewPost(e.target.value)}
                                            placeholder="What's on your mind?"
                                            className="mb-3 w-full resize-none border-0 bg-transparent text-gray-900 placeholder-gray-500 focus:ring-0 focus:outline-none dark:text-white"
                                            rows={3}
                                        />
                                        {photoPreviews.length > 0 && (
                                            <div className="mb-3 grid grid-cols-3 gap-2">
                                                {photoPreviews.map((preview, index) => (
                                                    <div key={index} className="relative">
                                                        <img src={preview} alt={`Preview ${index}`} className="h-24 w-full rounded-lg object-cover" />
                                                        <button
                                                            onClick={() => removePhoto(index)}
                                                            className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white"
                                                        >
                                                            <X className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div className="flex gap-2">
                                                <label className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700">
                                                    <Camera className="h-4 w-4" />
                                                    Photo
                                                    <input type="file" multiple accept="image/*" onChange={handlePhotoSelect} className="hidden" />
                                                </label>
                                                <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700">
                                                    <Video className="h-4 w-4" />
                                                    Video
                                                </button>
                                                <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700">
                                                    <FileText className="h-4 w-4" />
                                                    Document
                                                </button>
                                            </div>
                                            <button
                                                onClick={handlePost}
                                                disabled={!newPost.trim() && selectedPhotos.length === 0}
                                                className="rounded-lg bg-gradient-to-r from-blue-500 to-green-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:scale-[1.02] hover:shadow-lg disabled:opacity-50"
                                            >
                                                Post
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Feed Tabs */}
                            <div className="mb-6 flex border-b border-gray-200 dark:border-gray-700">
                                <button
                                    onClick={() => setActiveTab('all')}
                                    className={`px-4 py-2 font-medium ${
                                        activeTab === 'all'
                                            ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                                            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                    }`}
                                >
                                    All Posts
                                </button>
                                <button
                                    onClick={() => setActiveTab('trending')}
                                    className={`px-4 py-2 font-medium ${
                                        activeTab === 'trending'
                                            ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                                            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                    }`}
                                >
                                    Trending
                                </button>
                                <button
                                    onClick={() => setActiveTab('following')}
                                    className={`px-4 py-2 font-medium ${
                                        activeTab === 'following'
                                            ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                                            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                    }`}
                                >
                                    Following
                                </button>
                            </div>

                            {/* Posts Feed */}
                            <div className="space-y-6">
                                {(() => {
                                    const filteredPosts = posts.filter((post: any) => {
                                        // Filter posts based on active tab
                                        if (activeTab === 'all') {
                                            return true;
                                        } else if (activeTab === 'trending') {
                                            // For trending, show posts with more than 5 likes or 3 comments
                                            return (post.likes || 0) >= 5 || (post.comments?.length || 0) >= 3;
                                        } else if (activeTab === 'following') {
                                            // For following, show posts from users that the current user is following
                                            // Exclude own posts and show all posts if not following anyone (better UX for new users)
                                            if (post.user_id === auth.user.id) {
                                                return false; // Don't show own posts
                                            }
                                            if (!auth.followingIds || auth.followingIds.length === 0) {
                                                return true;
                                            }
                                            return auth.followingIds.includes(post.user_id);
                                        }
                                        return true;
                                    });

                                    if (filteredPosts.length === 0) {
                                        return (
                                            <div className="rounded-2xl border border-blue-200/30 bg-white/80 p-8 text-center shadow-xl dark:border-blue-700/30 dark:bg-slate-800/80">
                                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                                    {activeTab === 'following'
                                                        ? 'No posts from followed users'
                                                        : activeTab === 'trending'
                                                          ? 'No trending posts'
                                                          : 'No posts available'}
                                                </h3>
                                                <p className="mt-2 text-gray-600 dark:text-gray-400">
                                                    {activeTab === 'following'
                                                        ? 'Follow other users to see their posts here.'
                                                        : 'Be the first to create a post!'}
                                                </p>
                                            </div>
                                        );
                                    }

                                    return filteredPosts.map((post: any) => (
                                        <div
                                            key={post.id}
                                            className="rounded-2xl border border-blue-200/30 bg-white/80 p-4 shadow-xl md:p-6 dark:border-blue-700/30 dark:bg-slate-800/80"
                                        >
                                            <div className="flex items-start gap-3">
                                                <img
                                                    src={
                                                        post.avatar ||
                                                        `https://ui-avatars.com/api/?name=${encodeURIComponent(post.author)}&background=0D8ABC&color=fff`
                                                    }
                                                    alt={post.author}
                                                    className="h-10 w-10 rounded-full"
                                                />
                                                <div className="flex-1">
                                                    <div className="flex items-start justify-between">
                                                        <div>
                                                            <h3 className="font-semibold text-gray-900 dark:text-white">{post.author}</h3>
                                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                                {post.department} • {new Date(post.timestamp).toLocaleDateString()}
                                                            </p>
                                                        </div>
                                                        <div className="dropdown-container relative">
                                                            <button
                                                                onClick={() => toggleDropdown(post.id)}
                                                                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-700 dark:hover:text-gray-300"
                                                            >
                                                                <MoreHorizontal className="h-5 w-5" />
                                                            </button>
                                                            {dropdownOpen[post.id] && (
                                                                <div className="absolute right-0 z-10 mt-2 w-48 rounded-lg border border-gray-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
                                                                    <button
                                                                        onClick={() => {
                                                                            setReportModalOpen((prev) => ({ ...prev, [post.id]: true }));
                                                                            toggleDropdown(post.id);
                                                                        }}
                                                                        className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                                                                    >
                                                                        <Flag className="h-4 w-4" />
                                                                        Report Post
                                                                    </button>
                                                                    {auth.user.id === post.user_id && (
                                                                        <button
                                                                            onClick={() => {
                                                                                handleDelete(post.id);
                                                                                toggleDropdown(post.id);
                                                                            }}
                                                                            className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-100 dark:text-red-400 dark:hover:bg-gray-700"
                                                                        >
                                                                            <Trash2 className="h-4 w-4" />
                                                                            Delete Post
                                                                        </button>
                                                                    )}
                                                                    {auth.user.id !== post.user_id && (
                                                                        <button
                                                                            onClick={() => {
                                                                                if (auth.followingIds && auth.followingIds.includes(post.user_id)) {
                                                                                    handleUnfollow(post.user_id);
                                                                                } else {
                                                                                    handleFollow(post.user_id);
                                                                                }
                                                                            }}
                                                                            className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-blue-600 hover:bg-gray-100 dark:text-blue-400 dark:hover:bg-gray-700"
                                                                        >
                                                                            {auth.followingIds && auth.followingIds.includes(post.user_id) ? (
                                                                                <>
                                                                                    <UserCheck className="h-4 w-4" />
                                                                                    Unfollow User
                                                                                </>
                                                                            ) : (
                                                                                <>
                                                                                    <UserPlus className="h-4 w-4" />
                                                                                    Follow User
                                                                                </>
                                                                            )}
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <p className="mt-3 text-gray-700 dark:text-gray-300">{post.content}</p>
                                                    {post.photos && post.photos.length > 0 && (
                                                        <div className="mt-4">
                                                            {post.photos.length === 1 ? (
                                                                <img src={post.photos[0].url} alt="Post image" className="rounded-lg object-cover" />
                                                            ) : (
                                                                <div className="relative">
                                                                    <div className="relative h-64 overflow-hidden rounded-lg">
                                                                        <img
                                                                            src={post.photos[currentPhotoIndex[post.id] || 0]?.url}
                                                                            alt={`Post image ${currentPhotoIndex[post.id] || 0}`}
                                                                            className="h-full w-full object-cover"
                                                                        />
                                                                        <div className="absolute inset-0 flex items-center justify-between px-2">
                                                                            <button
                                                                                onClick={() => goToPreviousPhoto(post.id)}
                                                                                className="rounded-full bg-black/30 p-1 text-white hover:bg-black/50"
                                                                            >
                                                                                <ChevronLeft className="h-6 w-6" />
                                                                            </button>
                                                                            <button
                                                                                onClick={() => goToNextPhoto(post.id)}
                                                                                className="rounded-full bg-black/30 p-1 text-white hover:bg-black/50"
                                                                            >
                                                                                <ChevronRight className="h-6 w-6" />
                                                                            </button>
                                                                        </div>
                                                                        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
                                                                            {post.photos.map((_: any, index: number) => (
                                                                                <button
                                                                                    key={index}
                                                                                    onClick={() => goToPhoto(post.id, index)}
                                                                                    className={`h-2 w-2 rounded-full ${
                                                                                        index === (currentPhotoIndex[post.id] || 0)
                                                                                            ? 'bg-white'
                                                                                            : 'bg-white/50'
                                                                                    }`}
                                                                                />
                                                                            ))}
                                                                        </div>
                                                                    </div>
                                                                    <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                                                        {post.photos[currentPhotoIndex[post.id] || 0]?.caption}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}
                                                    <div className="mt-4 flex items-center justify-between">
                                                        <div className="flex items-center gap-4">
                                                            <button
                                                                onClick={() => handleLike(post.id)}
                                                                className={`flex items-center gap-1 text-sm ${
                                                                    likeState[post.id]
                                                                        ? 'text-red-500'
                                                                        : 'text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400'
                                                                }`}
                                                            >
                                                                <Heart className={`h-5 w-5 ${likeState[post.id] ? 'fill-current' : ''}`} />
                                                                <span>{post.likes || 0}</span>
                                                            </button>
                                                            <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400">
                                                                <MessageCircle className="h-5 w-5" />
                                                                <span>
                                                                    {post.comments && Array.isArray(post.comments) ? post.comments.length : 0}
                                                                </span>
                                                            </button>
                                                            <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-green-500 dark:text-gray-400 dark:hover:text-green-400">
                                                                <Share2 className="h-5 w-5" />
                                                                <span>Share</span>
                                                            </button>
                                                        </div>
                                                        <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-yellow-500 dark:text-gray-400 dark:hover:text-yellow-400">
                                                            <Bookmark className="h-5 w-5" />
                                                            <span>Save</span>
                                                        </button>
                                                    </div>
                                                    <div className="mt-4">
                                                        <div className="flex gap-2">
                                                            <input
                                                                type="text"
                                                                value={commentState[post.id] || ''}
                                                                onChange={(e) => setCommentState((prev) => ({ ...prev, [post.id]: e.target.value }))}
                                                                placeholder="Write a comment..."
                                                                className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-blue-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                                                            />
                                                            <button
                                                                onClick={() => handleComment(post.id)}
                                                                disabled={!commentState[post.id]?.trim()}
                                                                className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600 disabled:opacity-50"
                                                            >
                                                                <Send className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                        {post.comments && post.comments.length > 0 && (
                                                            <div className="mt-4 space-y-3">
                                                                {post.comments.map((comment: any) => (
                                                                    <div key={comment.id} className="flex gap-2">
                                                                        <img
                                                                            src={
                                                                                comment.avatar ||
                                                                                `https://ui-avatars.com/api/?name=${encodeURIComponent(comment.author)}&background=0D8ABC&color=fff`
                                                                            }
                                                                            alt={comment.author}
                                                                            className="h-8 w-8 rounded-full"
                                                                        />
                                                                        <div className="flex-1">
                                                                            <div className="rounded-lg bg-gray-100 px-3 py-2 dark:bg-slate-700">
                                                                                <div className="font-medium text-gray-900 dark:text-white">
                                                                                    {comment.author}
                                                                                </div>
                                                                                <p className="text-sm text-gray-700 dark:text-gray-300">
                                                                                    {comment.content}
                                                                                </p>
                                                                            </div>
                                                                            <div className="mt-1 flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                                                                                <span>
                                                                                    {new Date(comment.timestamp).toLocaleTimeString([], {
                                                                                        hour: '2-digit',
                                                                                        minute: '2-digit',
                                                                                    })}
                                                                                </span>
                                                                                <button
                                                                                    onClick={() => handleLikeComment(comment.id)}
                                                                                    className="flex items-center gap-1 hover:text-blue-500"
                                                                                >
                                                                                    <Heart className="h-3 w-3" />
                                                                                    <span>{comment.likes || 0}</span>
                                                                                </button>
                                                                                <button
                                                                                    onClick={() => {
                                                                                        // Toggle reply input
                                                                                        setReplyVisibility((prev) => ({
                                                                                            ...prev,
                                                                                            [`reply-${comment.id}`]: !prev[`reply-${comment.id}`],
                                                                                        }));
                                                                                    }}
                                                                                    className="hover:text-blue-500"
                                                                                >
                                                                                    Reply
                                                                                </button>
                                                                            </div>

                                                                            {/* Reply input */}
                                                                            {replyVisibility[`reply-${comment.id}`] && (
                                                                                <div className="mt-2 flex gap-2">
                                                                                    <input
                                                                                        type="text"
                                                                                        value={commentState[`reply-${comment.id}`] || ''}
                                                                                        onChange={(e) =>
                                                                                            setCommentState((prev) => ({
                                                                                                ...prev,
                                                                                                [`reply-${comment.id}`]: e.target.value,
                                                                                            }))
                                                                                        }
                                                                                        placeholder="Write a reply..."
                                                                                        className="flex-1 rounded-lg border border-gray-200 bg-white px-2 py-1 text-sm text-gray-900 focus:border-blue-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                                                                                    />
                                                                                    <button
                                                                                        onClick={() =>
                                                                                            handleReplyToComment(
                                                                                                comment.id,
                                                                                                commentState[`reply-${comment.id}`] || '',
                                                                                            )
                                                                                        }
                                                                                        disabled={!commentState[`reply-${comment.id}`]?.trim()}
                                                                                        className="rounded-lg bg-blue-500 px-2 py-1 text-xs text-white transition hover:bg-blue-600 disabled:opacity-50"
                                                                                    >
                                                                                        Reply
                                                                                    </button>
                                                                                </div>
                                                                            )}

                                                                            {/* Replies */}
                                                                            {comment.replies && comment.replies.length > 0 && (
                                                                                <div className="mt-2 space-y-2 border-l-2 border-gray-200 pl-4 dark:border-gray-700">
                                                                                    {comment.replies.map((reply: any) => (
                                                                                        <div key={reply.id} className="flex gap-2">
                                                                                            <img
                                                                                                src={
                                                                                                    reply.avatar ||
                                                                                                    `https://ui-avatars.com/api/?name=${encodeURIComponent(reply.author)}&background=0D8ABC&color=fff`
                                                                                                }
                                                                                                alt={reply.author}
                                                                                                className="h-6 w-6 rounded-full"
                                                                                            />
                                                                                            <div className="flex-1">
                                                                                                <div className="rounded bg-gray-50 px-2 py-1 text-xs dark:bg-slate-800">
                                                                                                    <div className="font-medium text-gray-900 dark:text-white">
                                                                                                        {reply.author}
                                                                                                    </div>
                                                                                                    <p className="text-gray-700 dark:text-gray-300">
                                                                                                        {reply.content}
                                                                                                    </p>
                                                                                                </div>
                                                                                                <div className="mt-1 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                                                                                    <span>
                                                                                                        {new Date(reply.timestamp).toLocaleTimeString(
                                                                                                            [],
                                                                                                            { hour: '2-digit', minute: '2-digit' },
                                                                                                        )}
                                                                                                    </span>
                                                                                                    <button
                                                                                                        onClick={() => handleLikeComment(reply.id)}
                                                                                                        className="flex items-center gap-1 hover:text-blue-500"
                                                                                                    >
                                                                                                        <Heart className="h-3 w-3" />
                                                                                                        <span>{reply.likes || 0}</span>
                                                                                                    </button>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ));
                                })()}
                            </div>
                        </div>

                        {/* Right Sidebar - Suggestions & Analytics */}
                        <div className="hidden space-y-6 lg:col-span-1 lg:block">
                            {/* Suggested Connections */}
                            <div className="rounded-2xl border border-blue-200/30 bg-white/80 p-4 shadow-xl md:p-6 dark:border-blue-700/30 dark:bg-slate-800/80">
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Suggested Connections</h3>
                                    <a
                                        href="/social/connections"
                                        className="text-sm text-blue-600 hover:text-blue-700 hover:underline dark:text-blue-400"
                                    >
                                        See All
                                    </a>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { id: 2, name: 'Dr. Sarah Johnson', department: 'Cardiology', mutual: '5 mutual connections' },
                                        { id: 3, name: 'Dr. Michael Chen', department: 'Neurology', mutual: '3 mutual connections' },
                                        { id: 4, name: 'Nurse Emily Rodriguez', department: 'Emergency', mutual: '7 mutual connections' },
                                    ].map((person, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=0D8ABC&color=fff`}
                                                    alt={person.name}
                                                    className="h-10 w-10 rounded-full"
                                                />
                                                <div>
                                                    <div className="font-medium text-gray-900 dark:text-white">{person.name}</div>
                                                    <div className="text-sm text-gray-500 dark:text-gray-400">{person.department}</div>
                                                </div>
                                            </div>
                                            <button
                                                className={`rounded-lg px-3 py-1 text-sm text-white transition ${
                                                    auth.followingIds && auth.followingIds.includes(person.id)
                                                        ? 'bg-gray-500 hover:bg-gray-600'
                                                        : 'bg-blue-500 hover:bg-blue-600'
                                                }`}
                                                onClick={() => {
                                                    if (auth.followingIds && auth.followingIds.includes(person.id)) {
                                                        handleUnfollow(person.id);
                                                    } else {
                                                        handleFollow(person.id);
                                                    }
                                                }}
                                            >
                                                {auth.followingIds && auth.followingIds.includes(person.id) ? 'Unfollow' : 'Follow'}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Recent Achievements */}
                            <div className="rounded-2xl border border-blue-200/30 bg-white/80 p-4 shadow-xl md:p-6 dark:border-blue-700/30 dark:bg-slate-800/80">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Recent Achievements</h3>
                                <div className="space-y-4">
                                    {[
                                        {
                                            title: 'Patient Care Excellence',
                                            description: 'Awarded for outstanding patient care',
                                            date: '2 days ago',
                                            icon: Award,
                                        },
                                        {
                                            title: 'Research Publication',
                                            description: 'Published paper in Medical Journal',
                                            date: '1 week ago',
                                            icon: FileText,
                                        },
                                        {
                                            title: 'Team Leadership',
                                            description: 'Led successful emergency response',
                                            date: '2 weeks ago',
                                            icon: Users,
                                        },
                                    ].map((achievement, index) => {
                                        const IconComponent = achievement.icon;
                                        return (
                                            <div key={index} className="flex items-start gap-3">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-900/30">
                                                    <IconComponent className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                                                </div>
                                                <div>
                                                    <h4 className="font-medium text-gray-900 dark:text-white">{achievement.title}</h4>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">{achievement.description}</p>
                                                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{achievement.date}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Engagement Analytics */}
                            <div className="rounded-2xl border border-blue-200/30 bg-white/80 p-6 shadow-xl dark:border-blue-700/30 dark:bg-slate-800/80">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Your Engagement</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                                                <Eye className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <span className="text-sm text-gray-700 dark:text-gray-200">Profile Views</span>
                                        </div>
                                        <span className="font-semibold text-gray-900 dark:text-white">1,247</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                                                <ThumbsUp className="h-4 w-4 text-green-600 dark:text-green-400" />
                                            </div>
                                            <span className="text-sm text-gray-700 dark:text-gray-200">Total Likes</span>
                                        </div>
                                        <span className="font-semibold text-gray-900 dark:text-white">456</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/30">
                                                <MessageCircle className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                            </div>
                                            <span className="text-sm text-gray-700 dark:text-gray-200">Comments</span>
                                        </div>
                                        <span className="font-semibold text-gray-900 dark:text-white">89</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30">
                                                <BarChart3 className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                                            </div>
                                            <span className="text-sm text-gray-700 dark:text-gray-200">Posts</span>
                                        </div>
                                        <span className="font-semibold text-gray-900 dark:text-white">23</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Report Modal */}
            {Object.keys(reportModalOpen).map(
                (postId) =>
                    reportModalOpen[parseInt(postId)] && (
                        <div key={postId} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl dark:bg-slate-800">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Report Post</h3>
                                <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                                    Please provide a reason for reporting this post. This helps us maintain a safe community.
                                </p>
                                <textarea
                                    className="w-full rounded-lg border border-gray-200 bg-white p-3 text-gray-900 shadow-sm focus:border-blue-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                                    rows={3}
                                    placeholder="Enter reason for reporting..."
                                    value={reportReason[parseInt(postId)] || ''}
                                    onChange={(e) => setReportReason((prev) => ({ ...prev, [parseInt(postId)]: e.target.value }))}
                                />
                                <div className="mt-6 flex gap-3">
                                    <button
                                        onClick={() => {
                                            setReportModalOpen((prev) => ({ ...prev, [parseInt(postId)]: false }));
                                            setReportReason((prev) => ({ ...prev, [parseInt(postId)]: '' }));
                                        }}
                                        className="flex-1 rounded-lg border border-gray-200 px-4 py-2 text-gray-700 transition hover:bg-gray-50 dark:border-slate-700 dark:text-gray-300 dark:hover:bg-slate-700"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={() => handleReport(parseInt(postId))}
                                        disabled={!reportReason[parseInt(postId)]?.trim()}
                                        className="flex-1 rounded-lg bg-orange-500 px-4 py-2 text-white transition hover:bg-orange-600 disabled:opacity-50"
                                    >
                                        Report Post
                                    </button>
                                </div>
                            </div>
                        </div>
                    ),
            )}
        </AppLayout>
    );
}
