import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { 
  BarChart3, 
  Calendar, 
  CheckCircle, 
  Clock, 
  FileText, 
  GraduationCap, 
  Heart, 
  User, 
  Users,
  Building,
  Shield,
  TrendingUp,
  AlertTriangle,
  Award,
  Target,
  Database,
  Settings,
  Bell,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  CheckSquare,
  Square
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin Dashboard',
        href: '/dashboard',
    },
];

interface AuthUser {
    id: number;
    name: string;
    email: string;
    role: string;
    [key: string]: any;
}

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    email: string;
    department: string;
    position: string;
    // ... other employee properties
    [key: string]: any;
}

interface DashboardStats {
    totalEmployees: number;
    totalUsers: number;
    presentToday: number;
    pendingLeaveRequests: number;
    activeBusinessTrips: number;
    activeTrainingPrograms: number;
    totalAssets: number;
}

interface TaskStats {
    total: number;
    completed: number;
    pending: number;
    inProgress: number;
}

interface RecentActivity {
    id?: number;
    employee_id?: number;
    type?: string;
    start_date?: string;
    end_date?: string;
    status?: string;
    created_at: string;
    name?: string;
    email?: string;
    department?: string;
    employee?: {
        name: string;
    };
}

interface DepartmentDistribution {
    name: string;
    count: number;
    percentage: number;
}

interface Announcement {
    id: number;
    title: string;
    content: string;
    created_at: string;
}

interface PageProps {
    auth: {
        user: AuthUser;
    };
    employee: Employee | null;
    stats: DashboardStats;
    recentActivities: {
        recentEmployees: RecentActivity[];
        recentLeaveRequests: RecentActivity[];
    };
    departmentDistribution: DepartmentDistribution[];
    recentAnnouncements: Announcement[];
    taskStats: TaskStats;
    [key: string]: any;
}

export default function Dashboard() {
    const { auth, employee, stats, recentActivities, departmentDistribution, recentAnnouncements, taskStats } = usePage<PageProps>().props;
    const user = auth?.user;
    
    // If user is not available, don't render anything
    if (!user) {
        return null;
    }
    
    // Admin dashboard content with enhanced admin-specific features
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gray-50">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiPjxyZWN0IHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjcGF0dGVybikiLz48L3N2Zz4=')] opacity-10"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Enhanced Header */}
                    <div className="mb-8">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between bg-white rounded-2xl p-6 shadow-xl text-gray-800">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-green-500 backdrop-blur-sm">
                                    <Shield className="h-8 w-8 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold">Administrator Dashboard</h1>
                                    <p className="text-gray-600 mt-1">Enterprise Resource Management Console</p>
                                </div>
                            </div>
                            <div className="mt-4 md:mt-0 flex space-x-3">
                                <div className="bg-gray-100 rounded-lg px-4 py-2 text-center">
                                    <p className="text-xs text-gray-600">Today</p>
                                    <p className="font-bold">{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                                </div>
                                <div className="bg-gray-100 rounded-lg px-4 py-2 text-center">
                                    <p className="text-xs text-gray-600">Status</p>
                                    <p className="font-bold flex items-center">
                                        <CheckCircle className="h-4 w-4 mr-1 text-green-600" />
                                        Online
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* System Status Overview */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                            <Database className="mr-3 h-6 w-6 text-blue-600" />
                            System Overview
                        </h2>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                            <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl border border-blue-200 p-6 shadow-lg">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Total Employees</p>
                                        <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalEmployees.toLocaleString()}</p>
                                        <p className="text-green-600 text-xs mt-1">↑ 12% from last month</p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                                        <Users className="h-6 w-6 text-blue-600" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-white to-green-50 rounded-2xl border border-green-200 p-6 shadow-lg">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Present Today</p>
                                        <p className="text-3xl font-bold text-gray-900 mt-2">{stats.presentToday.toLocaleString()}</p>
                                        <p className="text-green-600 text-xs mt-1">95.3% attendance rate</p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                                        <CheckCircle className="h-6 w-6 text-green-600" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-white to-teal-50 rounded-2xl border border-teal-200 p-6 shadow-lg">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Pending Requests</p>
                                        <p className="text-3xl font-bold text-gray-900 mt-2">{stats.pendingLeaveRequests}</p>
                                        <p className="text-orange-600 text-xs mt-1">Requires attention</p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100">
                                        <Clock className="h-6 w-6 text-teal-600" />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-white to-cyan-50 rounded-2xl border border-cyan-200 p-6 shadow-lg">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600">Active Training</p>
                                        <p className="text-3xl font-bold text-gray-900 mt-2">{stats.activeTrainingPrograms}</p>
                                        <p className="text-blue-600 text-xs mt-1">Programs in progress</p>
                                    </div>
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100">
                                        <GraduationCap className="h-6 w-6 text-cyan-600" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Task Statistics and Recent Announcements */}
                    <div className="mb-8 grid gap-6 lg:grid-cols-2">
                        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg">
                            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                <CheckSquare className="mr-2 h-5 w-5 text-blue-600" />
                                Task Management
                            </h3>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="bg-blue-50 rounded-lg p-4 text-center">
                                    <p className="text-2xl font-bold text-blue-600">{taskStats.total}</p>
                                    <p className="text-sm text-gray-600">Total Tasks</p>
                                </div>
                                <div className="bg-green-50 rounded-lg p-4 text-center">
                                    <p className="text-2xl font-bold text-green-600">{taskStats.completed}</p>
                                    <p className="text-sm text-gray-600">Completed</p>
                                </div>
                                <div className="bg-orange-50 rounded-lg p-4 text-center">
                                    <p className="text-2xl font-bold text-orange-600">{taskStats.inProgress}</p>
                                    <p className="text-sm text-gray-600">In Progress</p>
                                </div>
                                <div className="bg-red-50 rounded-lg p-4 text-center">
                                    <p className="text-2xl font-bold text-red-600">{taskStats.pending}</p>
                                    <p className="text-sm text-gray-600">Pending</p>
                                </div>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full" 
                                    style={{ width: `${taskStats.total > 0 ? (taskStats.completed / taskStats.total) * 100 : 0}%` }}
                                ></div>
                            </div>
                            <p className="text-xs text-gray-500 mt-2 text-center">
                                {taskStats.total > 0 ? Math.round((taskStats.completed / taskStats.total) * 100) : 0}% completion rate
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg">
                            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                <Bell className="mr-2 h-5 w-5 text-green-600" />
                                Recent Announcements
                            </h3>
                            <div className="space-y-4">
                                {recentAnnouncements.length > 0 ? (
                                    recentAnnouncements.map((announcement) => (
                                        <div key={announcement.id} className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                                            <h4 className="font-semibold text-gray-900">{announcement.title}</h4>
                                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">{announcement.content}</p>
                                            <p className="text-xs text-gray-500 mt-2">
                                                {new Date(announcement.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500 text-center py-4">No recent announcements</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Administrative Modules */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                            <Settings className="mr-3 h-6 w-6 text-blue-600" />
                            Administrative Modules
                        </h2>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                                        <Users className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">Employee Management</h3>
                                </div>
                                <p className="text-gray-600 text-sm mb-4">Manage employee records, departments, and organizational structure</p>
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>{stats.totalEmployees} Active</span>
                                    <span>23 Pending</span>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                                        <Calendar className="h-6 w-6 text-green-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">Attendance System</h3>
                                </div>
                                <p className="text-gray-600 text-sm mb-4">Monitor attendance, manage schedules, and generate reports</p>
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>{stats.presentToday} Present</span>
                                    <span>95.3% Rate</span>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100">
                                        <FileText className="h-6 w-6 text-teal-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">Leave Management</h3>
                                </div>
                                <p className="text-gray-600 text-sm mb-4">Process leave requests, track balances, and manage policies</p>
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>156 Requests</span>
                                    <span>{stats.pendingLeaveRequests} Pending</span>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100">
                                        <GraduationCap className="h-6 w-6 text-cyan-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">Training Programs</h3>
                                </div>
                                <p className="text-gray-600 text-sm mb-4">Organize training sessions, track progress, and manage certifications</p>
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>{stats.activeTrainingPrograms} Active</span>
                                    <span>142 Completed</span>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100">
                                        <Building className="h-6 w-6 text-indigo-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">Department Oversight</h3>
                                </div>
                                <p className="text-gray-600 text-sm mb-4">Monitor department performance and resource allocation</p>
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>4 Departments</span>
                                    <span>98% Capacity</span>
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
                                        <Award className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">Performance Reviews</h3>
                                </div>
                                <p className="text-gray-600 text-sm mb-4">Conduct evaluations, set goals, and track KPI achievements</p>
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>89 Reviews</span>
                                    <span>12 Pending</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Analytics Dashboard */}
                    <div className="mb-8 grid gap-6 lg:grid-cols-2">
                        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg">
                            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                <TrendingUp className="mr-2 h-5 w-5 text-blue-600" />
                                Employee Distribution
                            </h3>
                            <div className="space-y-4">
                                {departmentDistribution.map((dept, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between text-sm text-gray-700 mb-1">
                                            <span>{dept.name}</span>
                                            <span>{dept.count} ({dept.percentage}%)</span>
                                        </div>
                                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                            <div 
                                                className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full" 
                                                style={{ width: `${dept.percentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg">
                            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                                <Bell className="mr-2 h-5 w-5 text-green-600" />
                                Recent Activities
                            </h3>
                            <div className="space-y-4">
                                {recentActivities.recentEmployees.slice(0, 3).map((employee, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                                        <div className="flex items-center space-x-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                                                <User className="h-4 w-4 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-gray-900 text-sm font-medium">New Employee</p>
                                                <p className="text-gray-600 text-xs">{employee.name}</p>
                                            </div>
                                        </div>
                                        <span className="text-gray-500 text-xs">
                                            {new Date(employee.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                ))}
                                
                                {recentActivities.recentLeaveRequests.slice(0, 3).map((request, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                                        <div className="flex items-center space-x-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100">
                                                <FileText className="h-4 w-4 text-green-600" />
                                            </div>
                                            <div>
                                                <p className="text-gray-900 text-sm font-medium">Leave Request</p>
                                                <p className="text-gray-600 text-xs">
                                                    {request.employee?.name || 'Unknown'} - {request.type}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="text-gray-500 text-xs">
                                            {new Date(request.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Access Panel */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-lg">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                            <Target className="mr-3 h-6 w-6 text-blue-600" />
                            Quick Access
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <a href="/employees" className="flex flex-col items-center justify-center p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                                <Users className="h-8 w-8 text-blue-600 mb-2" />
                                <span className="text-gray-900 text-sm font-medium">Employees</span>
                            </a>
                            <a href="/attendance" className="flex flex-col items-center justify-center p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors">
                                <Calendar className="h-8 w-8 text-green-600 mb-2" />
                                <span className="text-gray-900 text-sm font-medium">Attendance</span>
                            </a>
                            <a href="/leave-requests" className="flex flex-col items-center justify-center p-4 bg-teal-50 rounded-xl hover:bg-teal-100 transition-colors">
                                <FileText className="h-8 w-8 text-teal-600 mb-2" />
                                <span className="text-gray-900 text-sm font-medium">Leave Requests</span>
                            </a>
                            <a href="/reports" className="flex flex-col items-center justify-center p-4 bg-cyan-50 rounded-xl hover:bg-cyan-100 transition-colors">
                                <BarChart3 className="h-8 w-8 text-cyan-600 mb-2" />
                                <span className="text-gray-900 text-sm font-medium">Reports</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}