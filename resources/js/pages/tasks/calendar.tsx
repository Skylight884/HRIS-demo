import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage } from '@inertiajs/react';
import { Calendar, ChevronLeft, ChevronRight, Edit, Eye, Plus, Search, Trash2, User } from 'lucide-react';
import { useState } from 'react';

interface Task {
    id: number;
    title: string;
    description: string;
    status: string;
    priority: string;
    assigned_by: string;
    assigned_to: string;
    department: string;
    due_date: string;
    created_at: string;
    progress: number;
    attachments: number;
    notes: any[];
}

export default function TaskCalendar() {
    const { tasks, myEmployee, auth } = usePage().props as any;
    const userRole = auth?.user?.role;

    const [currentDate, setCurrentDate] = useState(new Date());
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterPriority, setFilterPriority] = useState('all');
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    // Navigate to previous month
    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    // Navigate to next month
    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    // Navigate to today
    const goToToday = () => {
        setCurrentDate(new Date());
        setSelectedDate(new Date().toISOString().split('T')[0]);
    };

    // Get days in month
    const getDaysInMonth = (year: number, month: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    // Get first day of month (0 = Sunday, 1 = Monday, etc.)
    const getFirstDayOfMonth = (year: number, month: number) => {
        return new Date(year, month, 1).getDay();
    };

    // Generate calendar days
    const generateCalendarDays = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const firstDayOfMonth = getFirstDayOfMonth(year, month);

        const days = [];

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < firstDayOfMonth; i++) {
            days.push(null);
        }

        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            days.push({
                date: new Date(year, month, day),
                dateStr,
                day,
                isToday: new Date().toDateString() === new Date(year, month, day).toDateString(),
                tasks: tasks && Array.isArray(tasks) ? tasks.filter((task: Task) => task.due_date === dateStr) : [],
            });
        }

        return days;
    };

    const calendarDays = generateCalendarDays();
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Filter tasks based on search and filters
    const filteredTasks = tasks && Array.isArray(tasks) ? tasks.filter((task: Task) => {
        const matchesSearch =
            task.title.toLowerCase().includes(searchQuery.toLowerCase()) || task.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
        const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
        const matchesDate = !selectedDate || task.due_date === selectedDate;
        return matchesSearch && matchesStatus && matchesPriority && matchesDate;
    }) : [];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed':
                return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
            case 'in_progress':
                return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
            case 'pending':
                return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
            default:
                return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'urgent':
                return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
            case 'high':
                return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400';
            case 'medium':
                return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
            default:
                return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Calendar', href: route('tasks.calendar') }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Task Calendar - HRIS Rumah Sakit Mata" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-green-500 shadow-lg">
                                <Calendar className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                    Task Calendar
                                </h1>
                                <p className="text-gray-600 dark:text-gray-400">View and manage your tasks on a calendar</p>
                            </div>
                        </div>

                        {/* Calendar Navigation */}
                        <div className="mb-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={prevMonth}
                                    className="rounded-lg border border-gray-200 bg-white p-2 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
                                >
                                    <ChevronLeft className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                                </button>
                                <button
                                    onClick={goToToday}
                                    className="rounded-lg border border-gray-200 bg-white px-4 py-2 font-medium transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
                                >
                                    Today
                                </button>
                                <button
                                    onClick={nextMonth}
                                    className="rounded-lg border border-gray-200 bg-white p-2 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
                                >
                                    <ChevronRight className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                                </button>
                                <h2 className="ml-4 text-xl font-semibold text-gray-900 dark:text-white">
                                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                                </h2>
                            </div>

                            <div className="flex gap-2">
                                <Link
                                    href="/tasks/create"
                                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2 font-medium text-white shadow-lg transition-all duration-200 hover:shadow-xl"
                                >
                                    <Plus className="h-4 w-4" />
                                    New Task
                                </Link>
                            </div>
                        </div>

                        {/* Filters */}
                        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
                            <div className="relative flex-1">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search tasks..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pr-4 pl-10 text-gray-900 placeholder-gray-500 shadow-sm transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                                />
                            </div>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="min-w-[140px] rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-gray-900 shadow-sm transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                            >
                                <option value="all">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                            <select
                                value={filterPriority}
                                onChange={(e) => setFilterPriority(e.target.value)}
                                className="min-w-[140px] rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-gray-900 shadow-sm transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                            >
                                <option value="all">All Priority</option>
                                <option value="urgent">Urgent</option>
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Calendar View */}
                        <div className="lg:col-span-2">
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
                                {/* Day Headers */}
                                <div className="grid grid-cols-7 border-b border-gray-200 dark:border-gray-700">
                                    {dayNames.map((day) => (
                                        <div key={day} className="py-3 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
                                            {day}
                                        </div>
                                    ))}
                                </div>

                                {/* Calendar Days */}
                                <div className="grid grid-cols-7">
                                    {calendarDays.map((day, index) => (
                                        <div
                                            key={index}
                                            className={`min-h-32 border-r border-b border-gray-100 p-2 dark:border-gray-700 ${
                                                day?.isToday ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                                            } ${selectedDate === day?.dateStr ? 'bg-green-50 dark:bg-green-900/20' : ''}`}
                                            onClick={() => day?.dateStr && setSelectedDate(day.dateStr)}
                                        >
                                            {day ? (
                                                <>
                                                    <div
                                                        className={`mb-1 text-sm font-medium ${
                                                            day.isToday ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white'
                                                        }`}
                                                    >
                                                        {day.day}
                                                    </div>
                                                    <div className="space-y-1">
                                                        {day.tasks.slice(0, 3).map((task: Task) => (
                                                            <div
                                                                key={task.id}
                                                                className={`truncate rounded p-1 text-xs ${
                                                                    task.priority === 'urgent'
                                                                        ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                                                        : task.priority === 'high'
                                                                          ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400'
                                                                          : task.priority === 'medium'
                                                                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                                                                            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                                                                }`}
                                                                title={task.title}
                                                            >
                                                                {task.title}
                                                            </div>
                                                        ))}
                                                        {day.tasks.length > 3 && (
                                                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                                                +{day.tasks.length - 3} more
                                                            </div>
                                                        )}
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="h-full"></div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Task List for Selected Date */}
                        <div className="lg:col-span-1">
                            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-700 dark:bg-gray-800">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                                    {selectedDate ? `Tasks for ${new Date(selectedDate).toLocaleDateString()}` : 'Select a date to view tasks'}
                                </h3>

                                <div className="max-h-[600px] space-y-4 overflow-y-auto">
                                    {filteredTasks.length > 0 ? (
                                        filteredTasks.map((task: Task) => (
                                            <div
                                                key={task.id}
                                                className="rounded-xl border border-gray-200 bg-gray-50 p-4 transition-shadow hover:shadow-md dark:border-gray-600 dark:bg-gray-700/50"
                                            >
                                                <div className="mb-2 flex items-start justify-between">
                                                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">{task.title}</h4>
                                                    <div className="flex gap-1">
                                                        <button className="p-1 text-gray-400 transition-colors hover:text-blue-500">
                                                            <Eye className="h-4 w-4" />
                                                        </button>
                                                        <button className="p-1 text-gray-400 transition-colors hover:text-green-500">
                                                            <Edit className="h-4 w-4" />
                                                        </button>
                                                        <button className="p-1 text-gray-400 transition-colors hover:text-red-500">
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="mb-2 flex items-center gap-2">
                                                    <span className={`rounded-full px-2 py-1 text-xs font-medium ${getStatusColor(task.status)}`}>
                                                        {task.status.replace('_', ' ')}
                                                    </span>
                                                    <span className={`rounded-full px-2 py-1 text-xs font-medium ${getPriorityColor(task.priority)}`}>
                                                        {task.priority}
                                                    </span>
                                                </div>

                                                <div className="mb-2 flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                                                    <User className="h-3 w-3" />
                                                    <span>{task.assigned_to}</span>
                                                </div>

                                                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                                                    <span>{task.department}</span>
                                                    <span>{task.progress}%</span>
                                                </div>

                                                {/* Progress bar */}
                                                <div className="mt-2 h-1.5 w-full rounded-full bg-gray-200">
                                                    <div
                                                        className="h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-green-500"
                                                        style={{ width: `${task.progress}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="py-8 text-center">
                                            <Calendar className="mx-auto mb-3 h-12 w-12 text-gray-400" />
                                            <p className="text-gray-600 dark:text-gray-400">
                                                {selectedDate ? 'No tasks for this date' : 'Select a date to view tasks'}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

