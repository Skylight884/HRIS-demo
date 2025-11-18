import React, { useState, useEffect } from 'react';
import { Head, usePage, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import {
    Users,
    User,
    UserCheck,
    UserPlus,
    UserX,
    Calendar,
    TrendingUp,
    Target,
    Award,
    Search,
    Filter,
    Plus,
    Edit,
    Trash2,
    Eye,
    MessageSquare,
    BarChart3,
    Settings,
    Building,
    Phone,
    Mail,
    MapPin,
    CheckCircle,
    Clock,
    ArrowLeft
} from 'lucide-react';

interface TeamMember {
    id: number;
    name: string;
    position: string;
    department: string;
    email: string;
    phone: string;
    status: 'active' | 'inactive' | 'on_leave';
    tasks_completed: number;
    tasks_in_progress: number;
    performance_score: number;
    join_date: string;
    avatar?: string;
}

interface Team {
    id: number;
    name: string;
    description: string;
    department: string;
    manager: string;
    members_count: number;
    tasks_count: number;
    completed_tasks: number;
    performance_avg: number;
    created_at: string;
}

export default function TeamManagement() {
    const { teams, members, myEmployee, auth } = usePage().props as any;
    const userRole = auth?.user?.role;

    // Get initial tab from URL hash or default to 'teams'
    const getInitialTab = () => {
        if (window.location.hash) {
            const hash = window.location.hash.substring(1); // Remove the #
            if (['teams', 'members', 'performance'].includes(hash)) {
                return hash;
            }
        }
        return 'teams';
    };

    const [activeTab, setActiveTab] = useState(getInitialTab());
    const [searchQuery, setSearchQuery] = useState('');
    const [filterDepartment, setFilterDepartment] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [showCreateTeamModal, setShowCreateTeamModal] = useState(false);
    const [showAddMemberModal, setShowAddMemberModal] = useState(false);
    const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
    const [showTeamDetails, setShowTeamDetails] = useState(false);
    const [showMemberDetails, setShowMemberDetails] = useState(false);

    // Update URL hash when tab changes
    const handleTabChange = (tab: string) => {
        setActiveTab(tab);
        window.location.hash = tab;
    };

    // Handle browser back/forward buttons
    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.substring(1);
            if (hash && ['teams', 'members', 'performance'].includes(hash)) {
                setActiveTab(hash);
            } else {
                setActiveTab('teams');
            }
        };

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    // Mock data for demonstration
    const mockTeams: Team[] = [
        {
            id: 1,
            name: 'IT Development Team',
            description: 'Responsible for software development and system maintenance',
            department: 'Information Technology',
            manager: 'Alex Thompson',
            members_count: 8,
            tasks_count: 24,
            completed_tasks: 18,
            performance_avg: 87,
            created_at: '2025-01-15'
        },
        {
            id: 2,
            name: 'Medical Quality Team',
            description: 'Focus on patient care quality and safety standards',
            department: 'Medical Department',
            manager: 'Dr. Sarah Wilson',
            members_count: 6,
            tasks_count: 19,
            completed_tasks: 15,
            performance_avg: 92,
            created_at: '2025-02-20'
        },
        {
            id: 3,
            name: 'HR Operations',
            description: 'Human resources operations and employee management',
            department: 'Human Resources',
            manager: 'Maria Garcia',
            members_count: 5,
            tasks_count: 12,
            completed_tasks: 10,
            performance_avg: 83,
            created_at: '2025-03-10'
        }
    ];

    const mockMembers: TeamMember[] = [
        {
            id: 1,
            name: 'Alex Thompson',
            position: 'Senior Developer',
            department: 'Information Technology',
            email: 'alex.thompson@hospital.com',
            phone: '+62 812 3456 7890',
            status: 'active',
            tasks_completed: 24,
            tasks_in_progress: 3,
            performance_score: 92,
            join_date: '2024-03-15'
        },
        {
            id: 2,
            name: 'Dr. Sarah Wilson',
            position: 'Medical Director',
            department: 'Medical Department',
            email: 'sarah.wilson@hospital.com',
            phone: '+62 812 3456 7891',
            status: 'active',
            tasks_completed: 18,
            tasks_in_progress: 2,
            performance_score: 95,
            join_date: '2023-07-22'
        },
        {
            id: 3,
            name: 'Maria Garcia',
            position: 'HR Manager',
            department: 'Human Resources',
            email: 'maria.garcia@hospital.com',
            phone: '+62 812 3456 7892',
            status: 'active',
            tasks_completed: 15,
            tasks_in_progress: 4,
            performance_score: 88,
            join_date: '2024-11-05'
        },
        {
            id: 4,
            name: 'James Miller',
            position: 'Frontend Developer',
            department: 'Information Technology',
            email: 'james.miller@hospital.com',
            phone: '+62 812 3456 7893',
            status: 'active',
            tasks_completed: 20,
            tasks_in_progress: 1,
            performance_score: 85,
            join_date: '2025-01-10'
        },
        {
            id: 5,
            name: 'Lisa Chen',
            position: 'Quality Analyst',
            department: 'Medical Department',
            email: 'lisa.chen@hospital.com',
            phone: '+62 812 3456 7894',
            status: 'on_leave',
            tasks_completed: 12,
            tasks_in_progress: 3,
            performance_score: 80,
            join_date: '2024-09-18'
        }
    ];

    // Mock data for performance charts
    const performanceData = [
        { name: 'Jan', teamPerformance: 75, individualPerformance: 80 },
        { name: 'Feb', teamPerformance: 82, individualPerformance: 85 },
        { name: 'Mar', teamPerformance: 78, individualPerformance: 82 },
        { name: 'Apr', teamPerformance: 85, individualPerformance: 88 },
        { name: 'May', teamPerformance: 90, individualPerformance: 92 },
        { name: 'Jun', teamPerformance: 88, individualPerformance: 90 },
    ];

    const departmentData = [
        { name: 'IT', value: 25, color: 'bg-blue-500' },
        { name: 'Medical', value: 35, color: 'bg-green-500' },
        { name: 'HR', value: 15, color: 'bg-purple-500' },
        { name: 'Finance', value: 25, color: 'bg-amber-500' },
    ];

    const taskCompletionData = [
        { name: 'Completed', value: 87, color: 'bg-green-500' },
        { name: 'In Progress', value: 10, color: 'bg-blue-500' },
        { name: 'Pending', value: 3, color: 'bg-yellow-500' },
    ];

    // Function to view team details
    const viewTeamDetails = (team: Team) => {
        setSelectedTeam(team);
        setShowTeamDetails(true);
    };

    // Function to view member details
    const viewMemberDetails = (member: TeamMember) => {
        setSelectedMember(member);
        setShowMemberDetails(true);
    };

    // Function to close team details modal
    const closeTeamDetails = () => {
        setShowTeamDetails(false);
        setSelectedTeam(null);
    };

    // Function to close member details modal
    const closeMemberDetails = () => {
        setShowMemberDetails(false);
        setSelectedMember(null);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
            case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
            case 'on_leave': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const getPerformanceColor = (score: number) => {
        if (score >= 90) return 'text-green-600';
        if (score >= 80) return 'text-blue-600';
        if (score >= 70) return 'text-yellow-600';
        return 'text-red-600';
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Tasks', href: '/tasks' },
        { title: 'Team', href: '/tasks/team' }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Team Management - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-green-100 dark:from-[#0f172a] dark:via-[#1e293b] dark:to-[#134e4a]">
                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <Link 
                                    href="/tasks" 
                                    className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                                >
                                    <ArrowLeft className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                                </Link>
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center shadow-lg">
                                    <Users className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                                        Team Management
                                    </h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Manage teams, members, and performance
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
                            <button
                                onClick={() => handleTabChange('teams')}
                                className={`px-4 py-2 font-medium text-sm ${activeTab === 'teams' ? 'text-blue-600 border-b-2 border-blue-600 dark:text-blue-400 dark:border-blue-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}
                            >
                                Teams
                            </button>
                            <button
                                onClick={() => handleTabChange('members')}
                                className={`px-4 py-2 font-medium text-sm ${activeTab === 'members' ? 'text-blue-600 border-b-2 border-blue-600 dark:text-blue-400 dark:border-blue-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}
                            >
                                Team Members
                            </button>
                            <button
                                onClick={() => handleTabChange('performance')}
                                className={`px-4 py-2 font-medium text-sm ${activeTab === 'performance' ? 'text-blue-600 border-b-2 border-blue-600 dark:text-blue-400 dark:border-blue-400' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'}`}
                            >
                                Performance
                            </button>
                        </div>

                        {/* Search and Filters */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search teams or members..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm"
                                />
                            </div>
                            <select 
                                value={filterDepartment}
                                onChange={(e) => setFilterDepartment(e.target.value)}
                                className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[160px]"
                            >
                                <option value="all">All Departments</option>
                                <option value="it">Information Technology</option>
                                <option value="medical">Medical Department</option>
                                <option value="hr">Human Resources</option>
                                <option value="finance">Finance</option>
                            </select>
                            <select 
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm min-w-[140px]"
                            >
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="on_leave">On Leave</option>
                            </select>
                            <button className="px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 shadow-sm">
                                <Filter className="h-4 w-4" />
                            </button>
                            <button 
                                onClick={() => activeTab === 'teams' ? setShowCreateTeamModal(true) : setShowAddMemberModal(true)}
                                className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                {activeTab === 'teams' ? 'New Team' : 'Add Member'}
                            </button>
                        </div>
                    </div>

                    {/* Teams Tab */}
                    {activeTab === 'teams' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            {mockTeams.map((team) => (
                                <div key={team.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                                            <Users className="h-6 w-6 text-white" />
                                        </div>
                                        <div className="flex gap-2">
                                            <button 
                                                onClick={() => viewTeamDetails(team)}
                                                className="p-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </button>
                                            <button className="p-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors">
                                                <Edit className="h-4 w-4" />
                                            </button>
                                            <button className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50 transition-colors">
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                        {team.name}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                                        {team.description}
                                    </p>
                                    
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                                            {team.department}
                                        </span>
                                    </div>
                                    
                                    <div className="space-y-3 mb-4">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Manager</span>
                                            <span className="font-medium text-gray-900 dark:text-white">{team.manager}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Members</span>
                                            <span className="font-medium text-gray-900 dark:text-white">{team.members_count}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Tasks</span>
                                            <span className="font-medium text-gray-900 dark:text-white">{team.completed_tasks}/{team.tasks_count}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Performance</span>
                                            <span className={`font-medium ${getPerformanceColor(team.performance_avg)}`}>{team.performance_avg}%</span>
                                        </div>
                                    </div>
                                    
                                    <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                                Created {new Date(team.created_at).toLocaleDateString()}
                                            </span>
                                            <button 
                                                onClick={() => viewTeamDetails(team)}
                                                className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                                            >
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Members Tab */}
                    {activeTab === 'members' && (
                        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl mb-8">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-200 dark:border-gray-700">
                                            <th className="text-left py-4 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Member</th>
                                            <th className="text-left py-4 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Department</th>
                                            <th className="text-left py-4 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Position</th>
                                            <th className="text-center py-4 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Status</th>
                                            <th className="text-center py-4 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Tasks</th>
                                            <th className="text-center py-4 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Performance</th>
                                            <th className="text-center py-4 px-6 text-sm font-medium text-gray-600 dark:text-gray-400">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {mockMembers.map((member) => (
                                            <tr key={member.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white text-sm font-bold">
                                                            {member.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <div className="font-medium text-gray-900 dark:text-white">{member.name}</div>
                                                            <div className="text-sm text-gray-500 dark:text-gray-400">{member.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6">
                                                    <div className="flex items-center gap-2">
                                                        <Building className="h-4 w-4 text-gray-500" />
                                                        <span className="text-gray-900 dark:text-white">{member.department}</span>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-gray-900 dark:text-white">{member.position}</td>
                                                <td className="py-4 px-6 text-center">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                                                        {member.status.replace('_', ' ')}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-6 text-center">
                                                    <div className="flex items-center justify-center gap-2">
                                                        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full dark:bg-green-900/30 dark:text-green-400">
                                                            <CheckCircle className="h-3 w-3" />
                                                            {member.tasks_completed}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full dark:bg-blue-900/30 dark:text-blue-400">
                                                            <Clock className="h-3 w-3" />
                                                            {member.tasks_in_progress}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-center">
                                                    <div className={`font-medium ${getPerformanceColor(member.performance_score)}`}>
                                                        {member.performance_score}%
                                                    </div>
                                                </td>
                                                <td className="py-4 px-6 text-center">
                                                    <div className="flex items-center justify-center gap-2">
                                                        <button 
                                                            onClick={() => viewMemberDetails(member)}
                                                            className="p-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                        </button>
                                                        <button className="p-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 transition-colors">
                                                            <Edit className="h-4 w-4" />
                                                        </button>
                                                        <button className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50 transition-colors">
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Performance Tab */}
                    {activeTab === 'performance' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                            {/* Team Performance Overview */}
                            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Team Performance Overview</h2>
                                    <select className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm">
                                        <option>Last 30 Days</option>
                                        <option>Last Quarter</option>
                                        <option>Last Year</option>
                                    </select>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-5 border border-blue-100 dark:border-blue-800">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="h-10 w-10 rounded-lg bg-blue-500 flex items-center justify-center">
                                                <Target className="h-5 w-5 text-white" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</p>
                                                <p className="text-2xl font-bold text-gray-900 dark:text-white">124</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 text-sm text-green-600">
                                            <TrendingUp className="h-4 w-4" />
                                            <span>12% increase</span>
                                        </div>
                                    </div>
                                    
                                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-5 border border-green-100 dark:border-green-800">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="h-10 w-10 rounded-lg bg-green-500 flex items-center justify-center">
                                                <CheckCircle className="h-5 w-5 text-white" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
                                                <p className="text-2xl font-bold text-gray-900 dark:text-white">87</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 text-sm text-green-600">
                                            <TrendingUp className="h-4 w-4" />
                                            <span>8% increase</span>
                                        </div>
                                    </div>
                                    
                                    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl p-5 border border-purple-100 dark:border-purple-800">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="h-10 w-10 rounded-lg bg-purple-500 flex items-center justify-center">
                                                <Award className="h-5 w-5 text-white" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Performance</p>
                                                <p className="text-2xl font-bold text-gray-900 dark:text-white">87%</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 text-sm text-green-600">
                                            <TrendingUp className="h-4 w-4" />
                                            <span>5% increase</span>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Performance Chart */}
                                <div className="mb-8">
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Performance Trend</h3>
                                    <div className="h-64 flex items-end justify-between gap-2 px-2">
                                        {performanceData.map((item, index) => (
                                            <div key={index} className="flex flex-col items-center flex-1">
                                                <div className="flex items-end justify-center gap-1 w-full h-48">
                                                    <div className="flex flex-col items-center w-full">
                                                        <div 
                                                            className="w-full bg-gradient-to-t from-blue-500 to-cyan-500 rounded-t-lg transition-all duration-300 hover:from-blue-600 hover:to-cyan-600"
                                                            style={{ height: `${item.teamPerformance}%` }}
                                                        ></div>
                                                        <span className="text-xs text-gray-600 dark:text-gray-400 mt-2">{item.name}</span>
                                                    </div>
                                                    <div className="flex flex-col items-center w-full">
                                                        <div 
                                                            className="w-full bg-gradient-to-t from-green-500 to-emerald-500 rounded-t-lg transition-all duration-300 hover:from-green-600 hover:to-emerald-600"
                                                            style={{ height: `${item.individualPerformance}%` }}
                                                        ></div>
                                                        <span className="text-xs text-gray-600 dark:text-gray-400 mt-2">You</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                
                                {/* Department Distribution */}
                                <div className="mb-8">
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Department Distribution</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {departmentData.map((dept, index) => (
                                            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className={`h-3 w-3 rounded-full ${dept.color}`}></div>
                                                    <span className="font-medium text-gray-900 dark:text-white">{dept.name}</span>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{dept.value}%</span>
                                                    <div className="w-16 h-16 relative">
                                                        <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                                                            <path
                                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                                fill="none"
                                                                stroke="#eee"
                                                                strokeWidth="3"
                                                            />
                                                            <path
                                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="3"
                                                                strokeDasharray={`${dept.value}, 100`}
                                                                className={dept.color.replace('bg-', 'text-')}
                                                            />
                                                        </svg>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                
                                {/* Task Completion */}
                                <div>
                                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Task Completion</h3>
                                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                                        <div className="space-y-4">
                                            {taskCompletionData.map((item, index) => (
                                                <div key={index}>
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.name}</span>
                                                        <span className="text-sm font-bold text-gray-900 dark:text-white">{item.value}%</span>
                                                    </div>
                                                    <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                                                        <div 
                                                            className={`h-2 rounded-full ${item.color} transition-all duration-500`}
                                                            style={{ width: `${item.value}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Team Members Performance */}
                            <div className="lg:col-span-1">
                                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-xl">
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Top Performers</h2>
                                    
                                    <div className="space-y-4">
                                        {mockMembers.map((member, index) => (
                                            <div key={member.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                                <div className="relative">
                                                    <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex items-center justify-center text-white text-sm font-bold">
                                                        {member.name.charAt(0)}
                                                    </div>
                                                    {index < 3 && (
                                                        <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-yellow-400 flex items-center justify-center">
                                                            <span className="text-xs font-bold text-yellow-900">{index + 1}</span>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="font-medium text-gray-900 dark:text-white">{member.name}</h3>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">{member.position}</p>
                                                </div>
                                                <div className={`text-sm font-bold ${getPerformanceColor(member.performance_score)}`}>
                                                    {member.performance_score}%
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    
                                    <button className="w-full mt-6 py-2.5 text-sm font-medium text-blue-600 dark:text-blue-400 rounded-lg border border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors">
                                        View All Members
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}