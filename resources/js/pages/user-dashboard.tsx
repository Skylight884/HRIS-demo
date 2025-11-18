import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { BarChart3, Calendar, CheckCircle, Clock, FileText, GraduationCap, Heart, User, Users, Award, Target, TrendingUp, Bell, Mail, Phone, MapPin } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'My Dashboard',
        href: '/dashboard',
    },
];

interface Employee {
    id: number;
    employee_id: string;
    name: string;
    email: string;
    department: string;
    position: string;
    join_date?: string;
    employment_status?: string;
    phone?: string;
    address?: string;
    // ... other employee properties
    [key: string]: any;
}

interface PageProps {
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
            role: string;
            [key: string]: any;
        };
    };
    employee: Employee | null;
    [key: string]: any;
}

export default function UserDashboard() {
    const { auth, employee } = usePage<PageProps>().props;
    
    // Default values if employee data is not available
    const department = employee?.department || 'Unknown Department';
    const position = employee?.position || 'Unknown Position';
    const joinDate = employee?.join_date || 'Unknown';
    const employmentStatus = employee?.employment_status || 'Active';
    const phone = employee?.phone || 'Not provided';
    const address = employee?.address || 'Not provided';
    const attendanceStatus = 'Present'; // This would be dynamic in a real implementation
    const pendingRequests = 2; // This would be dynamic in a real implementation
    const trainingHours = 12; // This would be dynamic in a real implementation
    const performanceScore = 85; // This would be dynamic in a real implementation
    
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Dashboard - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
                <div className="container mx-auto px-4 py-8">
                    {/* Personal Header */}
                    <div className="mb-8">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl p-6 shadow-xl text-white">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                                    <User className="h-8 w-8 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold">Welcome, {auth.user.name}</h1>
                                    <p className="text-blue-100 mt-1">Here's your personal overview for today</p>
                                </div>
                            </div>
                            <div className="mt-4 md:mt-0 flex space-x-3">
                                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center">
                                    <p className="text-xs text-blue-100">Today</p>
                                    <p className="font-bold">{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center">
                                    <p className="text-xs text-blue-100">Status</p>
                                    <p className="font-bold flex items-center">
                                        <CheckCircle className="h-4 w-4 mr-1" />
                                        {attendanceStatus}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Employee Profile Card */}
                    <div className="mb-8 bg-white rounded-2xl border border-gray-200 p-6 shadow-lg">
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                            <User className="mr-2 h-5 w-5 text-blue-600" />
                            Your Profile
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="md:col-span-2">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Full Name</p>
                                        <p className="font-medium text-gray-900">{auth.user.name}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Email Address</p>
                                        <p className="font-medium text-gray-900">{auth.user.email}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Department</p>
                                        <p className="font-medium text-gray-900">{department}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Position</p>
                                        <p className="font-medium text-gray-900">{position}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Employee ID</p>
                                        <p className="font-medium text-gray-900">{employee?.employee_id || 'Not assigned'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Employment Status</p>
                                        <p className="font-medium text-gray-900">{employmentStatus}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="border-l border-gray-200 pl-6">
                                <h3 className="font-medium text-gray-900 mb-3">Contact Information</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center text-gray-600">
                                        <Phone className="h-4 w-4 mr-2 text-blue-600" />
                                        <span className="text-sm">{phone}</span>
                                    </div>
                                    <div className="flex items-center text-gray-600">
                                        <Mail className="h-4 w-4 mr-2 text-blue-600" />
                                        <span className="text-sm">{auth.user.email}</span>
                                    </div>
                                    <div className="flex items-center text-gray-600">
                                        <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                                        <span className="text-sm">{address}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Personal Statistics Cards */}
                    <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <div className="bg-gradient-to-br from-white to-blue-50 overflow-hidden rounded-2xl border border-blue-200 p-6 shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Your Department</p>
                                    <p className="text-xl font-bold text-gray-900">{department}</p>
                                    <p className="text-sm text-gray-500">{position}</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                                    <Users className="h-6 w-6 text-blue-600" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-white to-green-50 overflow-hidden rounded-2xl border border-green-200 p-6 shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Attendance Today</p>
                                    <p className="text-xl font-bold text-gray-900">{attendanceStatus}</p>
                                    <p className="text-sm text-gray-500">On time</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                                    <CheckCircle className="h-6 w-6 text-green-600" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-white to-teal-50 overflow-hidden rounded-2xl border border-teal-200 p-6 shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Pending Requests</p>
                                    <p className="text-xl font-bold text-gray-900">{pendingRequests}</p>
                                    <p className="text-sm text-gray-500">Leave & trips</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100">
                                    <Clock className="h-6 w-6 text-teal-600" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-white to-cyan-50 overflow-hidden rounded-2xl border border-cyan-200 p-6 shadow-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Training Hours</p>
                                    <p className="text-xl font-bold text-gray-900">{trainingHours}</p>
                                    <p className="text-sm text-gray-500">This quarter</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100">
                                    <GraduationCap className="h-6 w-6 text-cyan-600" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Performance & Goals Section */}
                    <div className="mb-8 grid gap-6 lg:grid-cols-2">
                        <div className="bg-white overflow-hidden rounded-2xl border border-gray-200 p-6 shadow-lg">
                            <h2 className="mb-4 flex items-center text-xl font-bold text-gray-900">
                                <Award className="mr-2 h-5 w-5 text-blue-600" />
                                Performance Overview
                            </h2>
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="text-sm text-gray-600">Current Score</p>
                                    <p className="text-2xl font-bold text-gray-900">{performanceScore}/100</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                                    <TrendingUp className="h-6 w-6 text-blue-600" />
                                </div>
                            </div>
                            <div className="h-3 w-full rounded-full bg-gray-200">
                                <div 
                                    className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-green-500" 
                                    style={{ width: `${performanceScore}%` }}
                                ></div>
                            </div>
                            <p className="mt-2 text-sm text-gray-600">
                                {performanceScore >= 80 ? 'Excellent performance this quarter!' : 
                                 performanceScore >= 60 ? 'Good progress, keep it up!' : 
                                 'There\'s room for improvement.'}
                            </p>
                        </div>

                        <div className="bg-white overflow-hidden rounded-2xl border border-gray-200 p-6 shadow-lg">
                            <h2 className="mb-4 flex items-center text-xl font-bold text-gray-900">
                                <Target className="mr-2 h-5 w-5 text-green-600" />
                                Upcoming Goals
                            </h2>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between rounded-lg border border-green-200/50 bg-green-50/80 p-3">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100">
                                            <GraduationCap className="h-4 w-4 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-800">Complete Advanced Training</p>
                                            <p className="text-sm text-gray-600">Due: Dec 15, 2025</p>
                                        </div>
                                    </div>
                                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">30%</span>
                                </div>

                                <div className="flex items-center justify-between rounded-lg border border-blue-200/50 bg-blue-50/80 p-3">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                                            <Target className="h-4 w-4 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-800">Submit Quarterly Report</p>
                                            <p className="text-sm text-gray-600">Due: Nov 30, 2025</p>
                                        </div>
                                    </div>
                                    <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800">Pending</span>
                                </div>
                                
                                <div className="flex items-center justify-between rounded-lg border border-teal-200/50 bg-teal-50/80 p-3">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-100">
                                            <Award className="h-4 w-4 text-teal-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-800">Performance Review</p>
                                            <p className="text-sm text-gray-600">Scheduled: Dec 10, 2025</p>
                                        </div>
                                    </div>
                                    <span className="rounded-full bg-teal-100 px-2 py-1 text-xs font-medium text-teal-800">Upcoming</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions for Regular Users */}
                    <div className="mb-8">
                        <h2 className="mb-6 text-2xl font-bold text-gray-900">Quick Actions</h2>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            <a 
                                href="/my-attendance" 
                                className="transform overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg">
                                        <Calendar className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">My Attendance</h3>
                                        <p className="text-sm text-gray-600">View your attendance records</p>
                                    </div>
                                </div>
                            </a>

                            <a 
                                href="/my-leave-requests" 
                                className="transform overflow-hidden rounded-2xl border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                        <FileText className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Leave Requests</h3>
                                        <p className="text-sm text-gray-600">Request time off</p>
                                    </div>
                                </div>
                            </a>

                            <a 
                                href="/my-training" 
                                className="transform overflow-hidden rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                        <GraduationCap className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">My Training</h3>
                                        <p className="text-sm text-gray-600">View training programs</p>
                                    </div>
                                </div>
                            </a>

                            <a 
                                href="/my-business-trips" 
                                className="transform overflow-hidden rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-50 to-yellow-50 p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 shadow-lg">
                                        <Heart className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Business Trips</h3>
                                        <p className="text-sm text-gray-600">View trip requests</p>
                                    </div>
                                </div>
                            </a>

                            <a 
                                href="/my-benefits" 
                                className="transform overflow-hidden rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50 p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 shadow-lg">
                                        <Heart className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">My Benefits</h3>
                                        <p className="text-sm text-gray-600">View benefits package</p>
                                    </div>
                                </div>
                            </a>

                            <a 
                                href="/social" 
                                className="transform overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-6 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg">
                                        <User className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">Social Platform</h3>
                                        <p className="text-sm text-gray-600">Connect with colleagues</p>
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* Recent Activities */}
                    <div className="mb-8">
                        <h2 className="mb-6 text-2xl font-bold text-gray-900">Recent Updates</h2>
                        <div className="bg-white overflow-hidden rounded-2xl border border-gray-200 p-6 shadow-lg">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between rounded-lg border border-blue-200/50 bg-blue-50/80 p-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                                            <Calendar className="h-4 w-4 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">Attendance Policy Update</p>
                                            <p className="text-sm text-gray-600">New guidelines for remote work attendance</p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-500">2 days ago</span>
                                </div>

                                <div className="flex items-center justify-between rounded-lg border border-green-200/50 bg-green-50/80 p-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100">
                                            <GraduationCap className="h-4 w-4 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">New Training Available</p>
                                            <p className="text-sm text-gray-600">Advanced Patient Care Techniques</p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-500">1 week ago</span>
                                </div>

                                <div className="flex items-center justify-between rounded-lg border border-purple-200/50 bg-purple-50/80 p-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100">
                                            <Heart className="h-4 w-4 text-purple-600" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">Health & Wellness Program</p>
                                            <p className="text-sm text-gray-600">New mental health resources available</p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-500">2 weeks ago</span>
                                </div>
                                
                                <div className="flex items-center justify-between rounded-lg border border-orange-200/50 bg-orange-50/80 p-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100">
                                            <Bell className="h-4 w-4 text-orange-600" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">Performance Review Scheduled</p>
                                            <p className="text-sm text-gray-600">Your quarterly review is coming up</p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-gray-500">3 weeks ago</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}