import React, { useState } from 'react';
import { Head, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import {
    MessageSquare,
    Plus,
    Calendar,
    Clock,
    AlertTriangle,
    CheckCircle2,
    RefreshCw,
    XCircle,
    Edit3,
    Trash2,
    Flag,
    User,
    ArrowLeft,
    Save
} from 'lucide-react';

interface Note {
    id: number;
    content: string;
    status: 'complete' | 'progress' | 'no';
    urgent: boolean;
    created_at: string;
    updated_at?: string;
    author: string;
    author_role: string;
}

interface TaskNotesProps {
    taskId: number;
    taskTitle: string;
    notes: Note[];
}

export default function TaskNotes() {
    const { taskId, taskTitle, notes: initialNotes, auth } = usePage().props as any;
    const userRole = auth?.user?.role;
    const userName = auth?.user?.name || 'Current User';

    const [notes, setNotes] = useState<Note[]>(initialNotes || []);
    const [newNote, setNewNote] = useState({
        content: '',
        status: 'progress' as const,
        urgent: false
    });
    const [editingNote, setEditingNote] = useState<number | null>(null);
    const [filterStatus, setFilterStatus] = useState<string>('all');
    const [filterUrgent, setFilterUrgent] = useState<boolean | null>(null);

    const handleAddNote = () => {
        if (!newNote.content.trim()) return;

        const note: Note = {
            id: Date.now(),
            content: newNote.content,
            status: newNote.status,
            urgent: newNote.urgent,
            created_at: new Date().toISOString(),
            author: userName,
            author_role: userRole
        };

        setNotes([...notes, note]);
        setNewNote({ content: '', status: 'progress', urgent: false });
        
        // Here you would typically send to backend
        console.log('Adding note:', note);
    };

    const handleUpdateNote = (noteId: number, updates: Partial<Note>) => {
        setNotes(notes.map(note => 
            note.id === noteId 
                ? { ...note, ...updates, updated_at: new Date().toISOString() }
                : note
        ));
        setEditingNote(null);
        
        // Here you would typically send to backend
        console.log('Updating note:', noteId, updates);
    };

    const handleDeleteNote = (noteId: number) => {
        if (confirm('Are you sure you want to delete this note?')) {
            setNotes(notes.filter(note => note.id !== noteId));
            // Here you would typically send to backend
            console.log('Deleting note:', noteId);
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'complete': return <CheckCircle2 className="h-4 w-4 text-green-500" />;
            case 'progress': return <RefreshCw className="h-4 w-4 text-blue-500" />;
            case 'no': return <XCircle className="h-4 w-4 text-red-500" />;
            default: return <Clock className="h-4 w-4 text-gray-500" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'complete': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
            case 'progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
            case 'no': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const filteredNotes = notes.filter(note => {
        const statusMatch = filterStatus === 'all' || note.status === filterStatus;
        const urgentMatch = filterUrgent === null || note.urgent === filterUrgent;
        return statusMatch && urgentMatch;
    });

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Task Notes', href: `/tasks/${taskId}/notes` }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Notes - ${taskTitle} - HRIS`} />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                {/* Animated Background */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-cyan-500/5 to-green-500/5"></div>
                
                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-r from-blue-500 via-cyan-500 to-green-500 flex items-center justify-center shadow-xl">
                                <MessageSquare className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-green-600 bg-clip-text text-transparent">
                                    Task Notes & Reminders
                                </h1>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                    {taskTitle}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="max-w-4xl mx-auto space-y-8">
                        {/* Add New Note */}
                        <div className="rounded-2xl border border-white/40 bg-white/80 p-8 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                <Plus className="h-6 w-6" />
                                Add New Note
                            </h2>
                            
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Note Content
                                    </label>
                                    <textarea
                                        value={newNote.content}
                                        onChange={(e) => setNewNote({...newNote, content: e.target.value})}
                                        rows={4}
                                        className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                        placeholder="Enter your note or reminder..."
                                    />
                                </div>

                                <div className="grid gap-6 md:grid-cols-2">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Status
                                        </label>
                                        <select
                                            value={newNote.status}
                                            onChange={(e) => setNewNote({...newNote, status: e.target.value as any})}
                                            className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                        >
                                            <option value="progress">In Progress</option>
                                            <option value="complete">Complete</option>
                                            <option value="no">Not Started</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Priority
                                        </label>
                                        <div className="flex items-center space-x-3">
                                            <label className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    checked={newNote.urgent}
                                                    onChange={(e) => setNewNote({...newNote, urgent: e.target.checked})}
                                                    className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                                                />
                                                <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Mark as Urgent</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <button
                                        onClick={handleAddNote}
                                        disabled={!newNote.content.trim()}
                                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <Save className="h-4 w-4" />
                                        Add Note
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Filters */}
                        <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                            <div className="flex flex-wrap gap-4 items-center">
                                <div className="flex items-center gap-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Status:</label>
                                    <select
                                        value={filterStatus}
                                        onChange={(e) => setFilterStatus(e.target.value)}
                                        className="rounded-lg border border-gray-300 bg-white/70 px-3 py-1 text-sm backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white"
                                    >
                                        <option value="all">All Status</option>
                                        <option value="complete">Complete</option>
                                        <option value="progress">In Progress</option>
                                        <option value="no">Not Started</option>
                                    </select>
                                </div>

                                <div className="flex items-center gap-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority:</label>
                                    <select
                                        value={filterUrgent === null ? 'all' : filterUrgent ? 'urgent' : 'normal'}
                                        onChange={(e) => setFilterUrgent(
                                            e.target.value === 'all' ? null : e.target.value === 'urgent'
                                        )}
                                        className="rounded-lg border border-gray-300 bg-white/70 px-3 py-1 text-sm backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white"
                                    >
                                        <option value="all">All Priority</option>
                                        <option value="urgent">Urgent</option>
                                        <option value="normal">Normal</option>
                                    </select>
                                </div>

                                <div className="ml-auto text-sm text-gray-600 dark:text-gray-400">
                                    {filteredNotes.length} note{filteredNotes.length !== 1 ? 's' : ''}
                                </div>
                            </div>
                        </div>

                        {/* Notes List */}
                        <div className="space-y-4">
                            {filteredNotes.length === 0 ? (
                                <div className="rounded-2xl border border-white/40 bg-white/80 p-12 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70 text-center">
                                    <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No notes found</h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        {notes.length === 0 ? 'Start by adding your first note above.' : 'Try adjusting your filters.'}
                                    </p>
                                </div>
                            ) : (
                                filteredNotes.map((note) => (
                                    <div key={note.id} className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                {getStatusIcon(note.status)}
                                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(note.status)}`}>
                                                    {note.status.charAt(0).toUpperCase() + note.status.slice(1)}
                                                </span>
                                                {note.urgent && (
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900/20 dark:text-red-400">
                                                        <AlertTriangle className="h-3 w-3" />
                                                        Urgent
                                                    </span>
                                                )}
                                            </div>
                                            
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => setEditingNote(note.id)}
                                                    className="text-gray-400 hover:text-indigo-500 transition-colors"
                                                >
                                                    <Edit3 className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteNote(note.id)}
                                                    className="text-gray-400 hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>

                                        {editingNote === note.id ? (
                                            <div className="space-y-4">
                                                <textarea
                                                    defaultValue={note.content}
                                                    className="w-full rounded-xl border border-gray-300 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white focus:ring-2 focus:ring-cyan-500"
                                                    rows={3}
                                                />
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-4">
                                                        <select
                                                            defaultValue={note.status}
                                                            className="rounded-lg border border-gray-300 bg-white/70 px-3 py-1 text-sm backdrop-blur-sm dark:border-gray-600 dark:bg-gray-800/70 dark:text-white"
                                                        >
                                                            <option value="progress">In Progress</option>
                                                            <option value="complete">Complete</option>
                                                            <option value="no">Not Started</option>
                                                        </select>
                                                        <label className="flex items-center">
                                                            <input
                                                                type="checkbox"
                                                                defaultChecked={note.urgent}
                                                                className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                                                            />
                                                            <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Urgent</span>
                                                        </label>
                                                    </div>
                                                    
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => setEditingNote(null)}
                                                            className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
                                                        >
                                                            Cancel
                                                        </button>
                                                        <button
                                                            onClick={() => handleUpdateNote(note.id, { content: note.content })}
                                                            className="px-3 py-1 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                                                        >
                                                            Save
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <div>
                                                <p className="text-gray-900 dark:text-white mb-3">{note.content}</p>
                                                <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                                                    <div className="flex items-center gap-4">
                                                        <span className="flex items-center gap-1">
                                                            <User className="h-4 w-4" />
                                                            {note.author}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Calendar className="h-4 w-4" />
                                                            {new Date(note.created_at).toLocaleDateString()}
                                                        </span>
                                                        {note.updated_at && (
                                                            <span className="text-xs text-gray-500">
                                                                (updated {new Date(note.updated_at).toLocaleDateString()})
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Back Button */}
                        <div className="flex justify-center">
                            <button
                                onClick={() => router.get('/tasks')}
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white/70 px-6 py-3 text-sm font-semibold text-gray-700 backdrop-blur-sm transition hover:bg-white dark:border-gray-600 dark:bg-gray-800/70 dark:text-gray-300"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Tasks
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}