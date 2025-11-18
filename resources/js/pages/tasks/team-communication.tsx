import AppLayout from '@/layouts/app-layout';
import TaskSidebar from '@/components/task-sidebar';
import { Head, usePage } from '@inertiajs/react';
import { Calendar, MessageSquare, MoreVertical, Paperclip, Phone, Plus, Search, Send, Smile, Users, Video, X } from 'lucide-react';
import { useState } from 'react';

interface Message {
    id: number;
    sender: {
        id: number;
        name: string;
        avatar?: string;
    };
    content: string;
    timestamp: string;
    isOwn: boolean;
    reactions?: { emoji: string; count: number; reacted: boolean }[];
    attachments?: { name: string; type: string; size: string }[];
}

interface TeamMember {
    id: number;
    name: string;
    status: 'online' | 'offline' | 'away';
    role: string;
    lastSeen?: string;
}

export default function TeamCommunication() {
    const { myEmployee, auth } = usePage().props as any;
    const userRole = auth?.user?.role;
    const userName = auth?.user?.name || 'Current User';

    const [activeTab, setActiveTab] = useState('chat');
    const [selectedTeam, setSelectedTeam] = useState('it-dev');
    const [message, setMessage] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [showFileUpload, setShowFileUpload] = useState(false);

    // Mock data
    const teams = [
        { id: 'it-dev', name: 'IT Development Team', members: 8, unread: 3 },
        { id: 'medical', name: 'Medical Quality Team', members: 6, unread: 0 },
        { id: 'hr', name: 'HR Operations', members: 5, unread: 2 },
        { id: 'finance', name: 'Finance Team', members: 4, unread: 0 },
    ];

    const messages: Message[] = [
        {
            id: 1,
            sender: { id: 2, name: 'Dr. Sarah Wilson' },
            content: 'Hi team, I wanted to update you on the patient satisfaction survey results.',
            timestamp: '10:30 AM',
            isOwn: false,
            reactions: [
                { emoji: '👍', count: 3, reacted: false },
                { emoji: '👏', count: 1, reacted: true },
            ],
        },
        {
            id: 2,
            sender: { id: 3, name: 'Maria Garcia' },
            content: 'Thanks for sharing, Sarah. The results look promising!',
            timestamp: '10:32 AM',
            isOwn: false,
            reactions: [{ emoji: '👍', count: 2, reacted: false }],
        },
        {
            id: 3,
            sender: { id: 1, name: userName },
            content: 'Yes, I agree. We should schedule a meeting to discuss the next steps.',
            timestamp: '10:35 AM',
            isOwn: true,
        },
        {
            id: 4,
            sender: { id: 4, name: 'James Miller' },
            content: 'I can prepare a presentation for the meeting. What time works best for everyone?',
            timestamp: '10:40 AM',
            isOwn: false,
            attachments: [{ name: 'presentation_draft.pptx', type: 'ppt', size: '2.4 MB' }],
        },
    ];

    const teamMembers: TeamMember[] = [
        { id: 1, name: userName, status: 'online', role: 'Developer' },
        { id: 2, name: 'Dr. Sarah Wilson', status: 'online', role: 'Medical Director' },
        { id: 3, name: 'Maria Garcia', status: 'away', role: 'HR Manager', lastSeen: '2 min ago' },
        { id: 4, name: 'James Miller', status: 'online', role: 'Frontend Developer' },
        { id: 5, name: 'Lisa Chen', status: 'offline', role: 'Quality Analyst', lastSeen: '1 hour ago' },
        { id: 6, name: 'Robert Johnson', status: 'online', role: 'Backend Developer' },
        { id: 7, name: 'Emma Davis', status: 'away', role: 'UI/UX Designer', lastSeen: '5 min ago' },
        { id: 8, name: 'Michael Brown', status: 'offline', role: 'DevOps Engineer', lastSeen: '30 min ago' },
    ];

    const handleSendMessage = () => {
        if (message.trim()) {
            // In a real app, this would send the message to the backend
            console.log('Sending message:', message);
            setMessage('');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'online':
                return 'bg-green-500';
            case 'away':
                return 'bg-yellow-500';
            case 'offline':
                return 'bg-gray-500';
            default:
                return 'bg-gray-500';
        }
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Team Communication', href: route('tasks.team.communication') },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Team Communication - HRIS Rumah Sakit Mata" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="flex">
                    <TaskSidebar 
                        activeTab="team_communication"
                        myEmployee={myEmployee}
                        auth={auth}
                    />
                    <div className="flex-1 relative container mx-auto px-4 py-8">
                        {/* Header */}
                        <div className="mb-8">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-green-500 shadow-lg">
                                    <MessageSquare className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        Team Communication
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">Collaborate with your team members in real-time</p>
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="mb-6 flex border-b border-gray-200 dark:border-gray-700">
                                <button
                                    onClick={() => setActiveTab('chat')}
                                    className={`px-4 py-2 text-sm font-medium ${
                                        activeTab === 'chat'
                                            ? 'border-b-2 border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                                            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                    }`}
                                >
                                    Team Chat
                                </button>
                                <button
                                    onClick={() => setActiveTab('video')}
                                    className={`px-4 py-2 text-sm font-medium ${
                                        activeTab === 'video'
                                            ? 'border-b-2 border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                                            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                    }`}
                                >
                                    Video Calls
                                </button>
                                <button
                                    onClick={() => setActiveTab('meetings')}
                                    className={`px-4 py-2 text-sm font-medium ${
                                        activeTab === 'meetings'
                                            ? 'border-b-2 border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                                            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                    }`}
                                >
                                    Meetings
                                </button>
                            </div>
                        </div>

                        {/* Chat Interface */}
                        {activeTab === 'chat' && (
                            <div className="flex gap-6">
                                {/* Sidebar - Teams List */}
                                <div className="w-80 rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
                                    <div className="border-b border-gray-200 p-4 dark:border-gray-700">
                                        <div className="mb-4 flex items-center justify-between">
                                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Teams</h2>
                                            <button className="rounded-lg bg-gray-100 p-2 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600">
                                                <Plus className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                                            </button>
                                        </div>

                                        <div className="relative">
                                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
                                            <input
                                                type="text"
                                                placeholder="Search teams..."
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pr-4 pl-10 text-sm text-gray-900 placeholder-gray-500 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-700 dark:text-white"
                                            />
                                        </div>
                                    </div>

                                    <div className="p-2">
                                        {teams.map((team) => (
                                            <button
                                                key={team.id}
                                                onClick={() => setSelectedTeam(team.id)}
                                                className={`flex w-full items-center justify-between rounded-lg p-3 text-left transition-colors ${
                                                    selectedTeam === team.id
                                                        ? 'border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/30'
                                                        : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                                                }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500">
                                                        <Users className="h-5 w-5 text-white" />
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-gray-900 dark:text-white">{team.name}</div>
                                                        <div className="text-xs text-gray-500 dark:text-gray-400">{team.members} members</div>
                                                    </div>
                                                </div>
                                                {team.unread > 0 && (
                                                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white">
                                                        {team.unread}
                                                    </span>
                                                )}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Team Members */}
                                    <div className="border-t border-gray-200 p-4 dark:border-gray-700">
                                        <h3 className="mb-3 text-sm font-medium text-gray-900 dark:text-white">Team Members</h3>
                                        <div className="space-y-2">
                                            {teamMembers.map((member) => (
                                                <div
                                                    key={member.id}
                                                    className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
                                                >
                                                    <div className="relative">
                                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-xs font-bold text-white">
                                                            {member.name.charAt(0)}
                                                        </div>
                                                        <div
                                                            className={`absolute right-0 bottom-0 h-2 w-2 rounded-full border-2 border-white dark:border-gray-800 ${getStatusColor(member.status)}`}
                                                        ></div>
                                                    </div>
                                                    <div className="min-w-0 flex-1">
                                                        <div className="truncate text-sm font-medium text-gray-900 dark:text-white">{member.name}</div>
                                                        <div className="truncate text-xs text-gray-500 dark:text-gray-400">{member.role}</div>
                                                    </div>
                                                    <div className="flex gap-1">
                                                        <button className="rounded-md bg-gray-100 p-1.5 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600">
                                                            <Phone className="h-3 w-3 text-gray-600 dark:text-gray-400" />
                                                        </button>
                                                        <button className="rounded-md bg-gray-100 p-1.5 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600">
                                                            <Video className="h-3 w-3 text-gray-600 dark:text-gray-400" />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Main Chat Area */}
                                <div className="flex flex-1 flex-col rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
                                    {/* Chat Header */}
                                    <div className="border-b border-gray-200 p-4 dark:border-gray-700">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500">
                                                    <Users className="h-5 w-5 text-white" />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-gray-900 dark:text-white">
                                                        {teams.find((t) => t.id === selectedTeam)?.name}
                                                    </h3>
                                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                                        {teamMembers.filter((m) => m.status === 'online').length} online
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <button className="rounded-lg bg-gray-100 p-2 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600">
                                                    <Phone className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                                                </button>
                                                <button className="rounded-lg bg-gray-100 p-2 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600">
                                                    <Video className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                                                </button>
                                                <button className="rounded-lg bg-gray-100 p-2 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600">
                                                    <MoreVertical className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Messages */}
                                    <div className="flex-1 space-y-4 overflow-y-auto p-4">
                                        {messages.map((msg) => (
                                            <div key={msg.id} className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}>
                                                <div
                                                    className={`max-w-xs lg:max-w-md xl:max-w-lg ${msg.isOwn ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white'} rounded-2xl px-4 py-2`}
                                                >
                                                    {!msg.isOwn && <div className="mb-1 text-sm font-medium">{msg.sender.name}</div>}
                                                    <div className="text-sm">{msg.content}</div>
                                                    {msg.attachments && (
                                                        <div className="mt-2 space-y-2">
                                                            {msg.attachments.map((attachment, idx) => (
                                                                <div
                                                                    key={idx}
                                                                    className={`flex items-center gap-2 rounded-lg p-2 ${msg.isOwn ? 'bg-blue-400/30' : 'bg-gray-200 dark:bg-gray-600'}`}
                                                                >
                                                                    <Paperclip className="h-4 w-4" />
                                                                    <div className="min-w-0 flex-1">
                                                                        <div className="truncate text-xs font-medium">{attachment.name}</div>
                                                                        <div className="text-xs opacity-75">{attachment.size}</div>
                                                                    </div>
                                                                    <button className="text-xs underline">Download</button>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                    <div className="mt-1 flex items-center justify-between">
                                                        <div className="text-xs opacity-75">{msg.timestamp}</div>
                                                        {msg.reactions && (
                                                            <div className="flex gap-1">
                                                                {msg.reactions.map((reaction, idx) => (
                                                                    <button
                                                                        key={idx}
                                                                        className={`rounded-full px-1.5 py-0.5 text-xs ${
                                                                            reaction.reacted
                                                                                ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                                                                                : 'bg-gray-200 text-gray-600 dark:bg-gray-600 dark:text-gray-300'
                                                                        }`}
                                                                    >
                                                                        {reaction.emoji} {reaction.count}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Message Input */}
                                    <div className="border-t border-gray-200 p-4 dark:border-gray-700">
                                        <div className="flex items-end gap-2">
                                            <div className="flex gap-1">
                                                <button
                                                    onClick={() => setShowFileUpload(!showFileUpload)}
                                                    className="rounded-lg bg-gray-100 p-2 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600"
                                                >
                                                    <Paperclip className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                                                </button>
                                                <button
                                                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                                                    className="rounded-lg bg-gray-100 p-2 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600"
                                                >
                                                    <Smile className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                                                </button>
                                            </div>

                                            <div className="relative flex-1">
                                                <textarea
                                                    value={message}
                                                    onChange={(e) => setMessage(e.target.value)}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter' && !e.shiftKey) {
                                                            e.preventDefault();
                                                            handleSendMessage();
                                                        }
                                                    }}
                                                    placeholder="Type your message..."
                                                    className="w-full resize-none rounded-lg border border-gray-200 bg-white px-4 py-2 text-gray-900 placeholder-gray-500 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-700 dark:text-white"
                                                    rows={1}
                                                />

                                                {showEmojiPicker && (
                                                    <div className="absolute bottom-full left-0 mb-2 rounded-lg border border-gray-200 bg-white p-2 shadow-lg dark:border-gray-700 dark:bg-gray-800">
                                                        <div className="flex gap-1">
                                                            {['👍', '👏', '❤️', '😂', '😮', '😢', '😡'].map((emoji) => (
                                                                <button
                                                                    key={emoji}
                                                                    onClick={() => {
                                                                        setMessage((prev) => prev + emoji);
                                                                        setShowEmojiPicker(false);
                                                                    }}
                                                                    className="rounded p-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                                                                >
                                                                    {emoji}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            <button
                                                onClick={handleSendMessage}
                                                disabled={!message.trim()}
                                                className="rounded-lg bg-gradient-to-r from-blue-500 to-green-500 p-2 text-white transition-all duration-200 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <Send className="h-4 w-4" />
                                            </button>
                                        </div>

                                        {showFileUpload && (
                                            <div className="mt-2 rounded-lg bg-gray-50 p-3 dark:bg-gray-700">
                                                <div className="flex items-center justify-between">
                                                    <div className="text-sm text-gray-600 dark:text-gray-400">Upload files</div>
                                                    <button
                                                        onClick={() => setShowFileUpload(false)}
                                                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                                    >
                                                        <X className="h-4 w-4" />
                                                    </button>
                                                </div>
                                                <div className="mt-2 flex items-center gap-2">
                                                    <button className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm transition-colors hover:bg-gray-50 dark:border-gray-500 dark:bg-gray-600 dark:hover:bg-gray-500">
                                                        Choose Files
                                                    </button>
                                                    <div className="text-xs text-gray-500 dark:text-gray-400">or drag and drop</div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Video Calls Tab */}
                        {activeTab === 'video' && (
                            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-xl dark:border-gray-700 dark:bg-gray-800">
                                <Video className="mx-auto mb-4 h-16 w-16 text-gray-400" />
                                <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">Video Conferencing</h3>
                                <p className="mb-6 text-gray-600 dark:text-gray-400">Start or join a video call with your team members</p>
                                <div className="flex justify-center gap-4">
                                    <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 font-medium text-white shadow-lg transition-all duration-200 hover:shadow-xl">
                                        <Video className="h-4 w-4" />
                                        Start New Call
                                    </button>
                                    <button className="flex items-center gap-2 rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700">
                                        <Phone className="h-4 w-4" />
                                        Join Existing Call
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Meetings Tab */}
                        {activeTab === 'meetings' && (
                            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xl dark:border-gray-700 dark:bg-gray-800">
                                <div className="mb-6 flex items-center justify-between">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Scheduled Meetings</h2>
                                    <button className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2 font-medium text-white shadow-lg transition-all duration-200 hover:shadow-xl">
                                        <Plus className="h-4 w-4" />
                                        Schedule Meeting
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                    {/* Meeting Card */}
                                    <div className="rounded-xl border border-gray-200 p-5 transition-shadow hover:shadow-lg dark:border-gray-700">
                                        <div className="mb-3 flex items-center justify-between">
                                            <h3 className="font-semibold text-gray-900 dark:text-white">Quarterly Review</h3>
                                            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                                <MoreVertical className="h-4 w-4" />
                                            </button>
                                        </div>
                                        <div className="mb-3 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                            <Calendar className="h-4 w-4" />
                                            <span>Tomorrow, 10:00 AM - 11:30 AM</span>
                                        </div>
                                        <div className="mb-4 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                            <Users className="h-4 w-4" />
                                            <span>8 participants</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="flex-1 rounded-lg bg-blue-50 px-3 py-1.5 text-sm text-blue-600 transition-colors hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-900/50">
                                                Join
                                            </button>
                                            <button className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600">
                                                Edit
                                            </button>
                                        </div>
                                    </div>

                                    {/* Add more meeting cards as needed */}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
