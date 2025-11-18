import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
    Users,
    Star,
    MessageSquare,
    Send,
    User,
    Building,
    Award,
    Target,
    Calendar,
    CheckCircle,
    AlertCircle,
    Info,
    UserCheck,
    Filter,
    Search,
    HelpCircle,
    BookOpen,
    Lightbulb,
    FileText,
    CheckSquare
} from 'lucide-react';
import KpiDictionary from '@/components/kpi-dictionary';
import TaskDictionary from '@/components/task-dictionary';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Performance', href: '/performance' },
    { title: 'Supervisor Feedback', href: '#' }
];

interface StaffKpi {
    employee: {
        id: number;
        name: string;
        email: string;
        department: string;
        position: string;
    };
    kpis: Array<{
        id: number;
        title: string;
        category: string;
        weight: number;
        current_progress: number;
        target: string;
        current: string;
        deadline: string;
        existing_feedback: {
            direct_supervisor_rating: number | null;
            indirect_supervisor_rating: number | null;
            feedback_text: string | null;
            last_updated: string | null;
        };
    }>;
}

interface SupervisorFeedbackProps {
    staffKpis: StaffKpi[];
    myEmployee: any;
    auth: any;
}

export default function SupervisorFeedback({ staffKpis, myEmployee, auth }: SupervisorFeedbackProps) {
    const [selectedEmployee, setSelectedEmployee] = useState<number | null>(null);
    const [selectedKpi, setSelectedKpi] = useState<number | null>(null);
    const [showFeedbackForm, setShowFeedbackForm] = useState(false);
    const [showDictionary, setShowDictionary] = useState(false);
    const [showTaskDictionary, setShowTaskDictionary] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('all');

    const { data, setData, post, processing, errors, reset } = useForm({
        employee_id: '',
        kpi_id: '',
        supervisor_type: 'direct' as 'direct' | 'indirect',
        rating: 5,
        feedback_text: '',
    });

    // Filter staff based on search and department
    const filteredStaff = staffKpis.filter(staff => {
        const matchesSearch = staff.employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            staff.employee.position.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDepartment = departmentFilter === 'all' || staff.employee.department === departmentFilter;
        return matchesSearch && matchesDepartment;
    });

    const departments = [...new Set(staffKpis.map(staff => staff.employee.department))];

    const handleSubmitFeedback = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('performance.supervisor-feedback.store'), {
            onSuccess: () => {
                setShowFeedbackForm(false);
                setSelectedEmployee(null);
                setSelectedKpi(null);
                reset();
            }
        });
    };

    const openFeedbackForm = (employeeId: number, kpiId: number) => {
        setData({
            employee_id: employeeId.toString(),
            kpi_id: kpiId.toString(),
            supervisor_type: 'direct',
            rating: 5,
            feedback_text: '',
        });
        setSelectedEmployee(employeeId);
        setSelectedKpi(kpiId);
        setShowFeedbackForm(true);
    };

    const getProgressColor = (progress: number) => {
        if (progress >= 90) return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
        if (progress >= 70) return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
        if (progress >= 50) return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400';
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
    };

    const getCategoryColor = (category: string) => {
        if (category.includes('Department')) return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
        if (category.includes('Individual')) return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400';
        if (category.includes('Team')) return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    };

    // KPI explanations and evaluation guidelines
    const kpiExplanations = {
        'Annual Sales Target Achievement': {
            description: 'Measures the ability to meet yearly sales goals and revenue targets for the department or hospital.',
            whatToLook: ['Monthly sales performance', 'Client relationship management', 'Revenue growth trends', 'Target achievement consistency'],
            medicalContext: 'For medical staff: Patient service quality leading to patient satisfaction and referrals. For corporate: Direct revenue generation.',
            evaluationCriteria: {
                5: 'Consistently exceeds targets (>100%), shows exceptional performance',
                4: 'Meets or slightly exceeds targets (90-100%), reliable performance', 
                3: 'Generally meets targets (80-89%), average performance',
                2: 'Occasionally meets targets (70-79%), needs improvement',
                1: 'Rarely meets targets (<70%), requires significant improvement'
            }
        },
        'Individual Performance Metrics': {
            description: 'Evaluates personal work quality, punctuality, professional development, and individual contributions.',
            whatToLook: ['Work quality and accuracy', 'Punctuality and attendance', 'Professional development', 'Initiative and innovation'],
            medicalContext: 'For medical staff: Patient care quality, medical accuracy, continuing education. For corporate: Task efficiency, skill development.',
            evaluationCriteria: {
                5: 'Outstanding individual performance, exceeds expectations in all areas',
                4: 'Good performance, meets expectations with some areas of excellence',
                3: 'Satisfactory performance, meets basic expectations consistently',
                2: 'Below average performance, improvement needed in several areas',
                1: 'Poor performance, significant improvement required immediately'
            }
        },
        'Team Project Collaboration': {
            description: 'Assesses teamwork skills, communication, and contribution to group projects and departmental goals.',
            whatToLook: ['Teamwork and cooperation', 'Communication skills', 'Project contribution', 'Leadership potential'],
            medicalContext: 'For medical staff: Collaboration in patient care, interdisciplinary communication. For corporate: Cross-department projects.',
            evaluationCriteria: {
                5: 'Exceptional team player, leads collaboration efforts effectively',
                4: 'Good team member, contributes positively to team dynamics',
                3: 'Adequate team participation, fulfills team responsibilities',
                2: 'Limited team contribution, occasional collaboration issues',
                1: 'Poor team skills, creates challenges for team effectiveness'
            }
        }
    };

    // Get KPI explanation
    const getKpiExplanation = (kpiTitle: string) => {
        return kpiExplanations[kpiTitle as keyof typeof kpiExplanations] || {
            description: 'General performance indicator measuring specific work-related outcomes.',
            whatToLook: ['Performance consistency', 'Quality of work', 'Achievement of goals'],
            medicalContext: 'Evaluate based on role-specific responsibilities and department requirements.',
            evaluationCriteria: {
                5: 'Excellent performance exceeding expectations',
                4: 'Good performance meeting expectations',
                3: 'Satisfactory performance meeting basic requirements',
                2: 'Below average performance needing improvement',
                1: 'Poor performance requiring immediate attention'
            }
        };
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Supervisor Feedback - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/3 via-purple-500/3 to-green-500/3"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="flex items-center justify-center gap-3 mb-4">
                            <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center">
                                <UserCheck className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                                Supervisor Feedback
                            </h1>
                        </div>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                            Provide feedback and ratings for your team members' KPI performance
                            {myEmployee && (
                                <span className="block mt-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                                    🏥 {myEmployee.name} • {myEmployee.department} • {myEmployee.position}
                                </span>
                            )}
                        </p>
                    </div>

                    {/* Enhanced Role-based access info with evaluation guidance */}
                    <div className="mb-6 rounded-xl border border-blue-200/60 bg-blue-50/80 p-6 dark:border-blue-700/40 dark:bg-blue-900/30">
                        <div className="flex items-start gap-3">
                            <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
                                    👥 Supervisor Feedback System - Evaluation Guide
                                </h3>
                                <p className="text-sm text-blue-800 dark:text-blue-200 mb-4">
                                    As a supervisor, you provide crucial feedback for staff performance evaluation. This guide helps you understand what to assess, especially for departments outside your direct expertise.
                                </p>
                                
                                <div className="grid md:grid-cols-2 gap-4 mb-4">
                                    <div className="bg-white/60 rounded-lg p-3 dark:bg-slate-800/60">
                                        <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">🎯 Direct Supervisors</h4>
                                        <ul className="text-xs text-blue-700 dark:text-blue-300 space-y-1">
                                            <li>• You know the employee's daily work and challenges</li>
                                            <li>• Focus on work quality, consistency, and team dynamics</li>
                                            <li>• Consider department-specific requirements</li>
                                            <li>• Evaluate based on direct observation</li>
                                        </ul>
                                    </div>
                                    <div className="bg-white/60 rounded-lg p-3 dark:bg-slate-800/60">
                                        <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">🔍 Indirect Supervisors</h4>
                                        <ul className="text-xs text-purple-700 dark:text-purple-300 space-y-1">
                                            <li>• Provide broader organizational perspective</li>
                                            <li>• Focus on collaboration across departments</li>
                                            <li>• Evaluate communication and adaptability</li>
                                            <li>• Use the detailed KPI explanations below</li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 dark:from-green-900/20 dark:to-emerald-900/20">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">💡 Evaluation Tips</h4>
                                            <div className="text-xs text-green-700 dark:text-green-300 space-y-1">
                                                <p>• <strong>Medical Staff:</strong> Focus on patient care quality, medical accuracy, team collaboration in treatments</p>
                                                <p>• <strong>Corporate Staff:</strong> Emphasize efficiency, project delivery, administrative excellence, support quality</p>
                                                <p>• <strong>When Unsure:</strong> Click "View Details" on each KPI for comprehensive explanations and rating guidelines</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setShowDictionary(true)}
                                            className="ml-2 inline-flex items-center gap-2 rounded-lg bg-green-600 hover:bg-green-700 px-3 py-1.5 text-xs font-medium text-white shadow-md transition-all duration-200 hover:scale-105"
                                        >
                                            <FileText className="h-3 w-3" />
                                            KPI Guide
                                        </button>
                                        <button
                                            onClick={() => setShowTaskDictionary(true)}
                                            className="ml-2 inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-3 py-1.5 text-xs font-medium text-white shadow-md transition-all duration-200 hover:scale-105"
                                        >
                                            <CheckSquare className="h-3 w-3" />
                                            Task Guide
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Search and Filter Controls */}
                    <div className="mb-6 flex flex-col lg:flex-row gap-4 items-center justify-between">
                        <div className="flex flex-wrap gap-4 items-center">
                            <div className="flex items-center gap-2">
                                <Search className="h-5 w-5 text-gray-500" />
                                <input
                                    type="text"
                                    placeholder="Search employees..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <Filter className="h-5 w-5 text-gray-500" />
                                <select 
                                    value={departmentFilter}
                                    onChange={(e) => setDepartmentFilter(e.target.value)}
                                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                >
                                    <option value="all">All Departments</option>
                                    {departments.map(dept => (
                                        <option key={dept} value={dept}>{dept}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                            {filteredStaff.length} staff members • {filteredStaff.reduce((acc, staff) => acc + staff.kpis.length, 0)} KPIs to review
                        </div>
                    </div>

                    {/* Staff KPI Cards */}
                    <div className="space-y-6">
                        {filteredStaff.length === 0 ? (
                            <div className="rounded-2xl border border-white/40 bg-white/80 p-12 text-center shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                <Users className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No staff found</h3>
                                <p className="text-gray-600 dark:text-gray-400">No team members match your search criteria.</p>
                            </div>
                        ) : (
                            filteredStaff.map((staffData) => (
                                <div key={staffData.employee.id} className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                    {/* Employee Header */}
                                    <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-200/60 dark:border-slate-600">
                                        <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center text-white font-semibold text-lg">
                                            {staffData.employee.name.charAt(0)}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                                                {staffData.employee.name}
                                            </h3>
                                            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                                                <span className="flex items-center gap-1">
                                                    <Building className="h-4 w-4" />
                                                    {staffData.employee.department}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <User className="h-4 w-4" />
                                                    {staffData.employee.position}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* KPI List */}
                                    <div className="space-y-4">
                                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                            <Target className="h-5 w-5" />
                                            KPI Performance ({staffData.kpis.length} targets)
                                        </h4>
                                        
                                        <div className="grid gap-4">
                                            {staffData.kpis.map((kpi) => {
                                                const explanation = getKpiExplanation(kpi.title);
                                                return (
                                                    <div key={kpi.id} className="rounded-xl border border-gray-200/60 bg-gradient-to-br from-white/90 to-gray-50/90 p-5 shadow-sm dark:border-slate-600 dark:from-slate-700/80 dark:to-slate-600/80">
                                                        <div className="flex items-start justify-between mb-4">
                                                            <div className="flex-1">
                                                                <h5 className="font-semibold text-gray-900 dark:text-white mb-2 text-lg">
                                                                    {kpi.title}
                                                                </h5>
                                                                <div className="flex items-center gap-2 mb-3">
                                                                    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${getCategoryColor(kpi.category)}`}>
                                                                        <Award className="h-3 w-3" />
                                                                        {kpi.category}
                                                                    </span>
                                                                    <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                                                                        Weight: {kpi.weight}%
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium ${getProgressColor(kpi.current_progress)}`}>
                                                                {kpi.current_progress >= 90 ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                                                                {kpi.current_progress}%
                                                            </span>
                                                        </div>

                                                        {/* KPI Description & Context */}
                                                        <div className="mb-4 p-3 bg-blue-50/80 dark:bg-blue-900/30 rounded-lg border border-blue-200/40 dark:border-blue-700/40">
                                                            <h6 className="font-medium text-blue-900 dark:text-blue-100 mb-2 flex items-center gap-2">
                                                                <HelpCircle className="h-4 w-4" />
                                                                What This KPI Measures
                                                            </h6>
                                                            <p className="text-sm text-blue-800 dark:text-blue-200 mb-3">
                                                                {explanation.description}
                                                            </p>
                                                            <div className="mb-3">
                                                                <p className="text-xs font-medium text-blue-700 dark:text-blue-300 mb-1">Key Areas to Evaluate:</p>
                                                                <div className="flex flex-wrap gap-1">
                                                                    {explanation.whatToLook.map((area, idx) => (
                                                                        <span key={idx} className="inline-block bg-blue-100 dark:bg-blue-800/50 text-blue-700 dark:text-blue-300 px-2 py-1 rounded text-xs">
                                                                            {area}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            <div className="text-xs text-blue-600 dark:text-blue-400 bg-blue-100/60 dark:bg-blue-800/30 p-2 rounded">
                                                                <strong>Context:</strong> {explanation.medicalContext}
                                                            </div>
                                                        </div>

                                                        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                                                            <div className="bg-white/80 dark:bg-slate-800/80 p-3 rounded-lg">
                                                                <p className="text-gray-500 dark:text-gray-400 mb-1">Target:</p>
                                                                <p className="font-semibold text-gray-900 dark:text-white text-lg">{kpi.target}</p>
                                                            </div>
                                                            <div className="bg-white/80 dark:bg-slate-800/80 p-3 rounded-lg">
                                                                <p className="text-gray-500 dark:text-gray-400 mb-1">Current:</p>
                                                                <p className="font-semibold text-gray-900 dark:text-white text-lg">{kpi.current}</p>
                                                            </div>
                                                        </div>

                                                        {/* Progress Bar */}
                                                        <div className="mb-4">
                                                            <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                                                                <span>Progress</span>
                                                                <span>{kpi.current_progress}%</span>
                                                            </div>
                                                            <div className="w-full bg-gray-200 rounded-full h-3 dark:bg-gray-700">
                                                                <div 
                                                                    className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-500 shadow-sm"
                                                                    style={{ width: `${kpi.current_progress}%` }}
                                                                ></div>
                                                            </div>
                                                        </div>

                                                        {/* Rating Guidelines Preview */}
                                                        <div className="mb-4 p-3 bg-amber-50/80 dark:bg-amber-900/20 rounded-lg border border-amber-200/40 dark:border-amber-700/40">
                                                            <h6 className="font-medium text-amber-900 dark:text-amber-100 mb-2 text-sm flex items-center gap-2">
                                                                <Star className="h-4 w-4" />
                                                                Quick Rating Guide
                                                            </h6>
                                                            <div className="grid grid-cols-1 gap-1 text-xs">
                                                                <div className="flex justify-between">
                                                                    <span className="text-amber-700 dark:text-amber-300">⭐⭐⭐⭐⭐</span>
                                                                    <span className="text-amber-800 dark:text-amber-200">{explanation.evaluationCriteria[5]}</span>
                                                                </div>
                                                                <div className="flex justify-between">
                                                                    <span className="text-amber-700 dark:text-amber-300">⭐⭐⭐</span>
                                                                    <span className="text-amber-800 dark:text-amber-200">{explanation.evaluationCriteria[3]}</span>
                                                                </div>
                                                                <div className="flex justify-between">
                                                                    <span className="text-amber-700 dark:text-amber-300">⭐</span>
                                                                    <span className="text-amber-800 dark:text-amber-200">{explanation.evaluationCriteria[1]}</span>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Footer with deadline and action */}
                                                        <div className="flex items-center justify-between pt-3 border-t border-gray-200/60 dark:border-slate-600">
                                                            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                                                                <Calendar className="h-4 w-4" />
                                                                <span>Deadline: {new Date(kpi.deadline).toLocaleDateString('id-ID')}</span>
                                                            </div>
                                                            <button
                                                                onClick={() => openFeedbackForm(staffData.employee.id, kpi.id)}
                                                                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-500 to-blue-500 px-4 py-2 text-sm font-medium text-white shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
                                                            >
                                                                <MessageSquare className="h-4 w-4" />
                                                                Give Feedback
                                                            </button>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Feedback Form Modal */}
                    {showFeedbackForm && (
                        <div className="fixed inset-0 bg-gradient-to-br from-blue-200/40 via-purple-200/40 to-slate-300/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20">
                                {/* Modal Header */}
                                <div className="p-6 border-b border-gray-200/60 dark:border-slate-600">
                                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                        Submit Supervisor Feedback
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Providing feedback for: <strong>{filteredStaff.find(s => s.employee.id === selectedEmployee)?.employee.name}</strong>
                                    </p>
                                </div>

                                {/* KPI Context Section */}
                                <div className="p-6 bg-gradient-to-r from-blue-50/80 to-purple-50/80 dark:from-blue-900/20 dark:to-purple-900/20">
                                    {(() => {
                                        const currentStaff = filteredStaff.find(s => s.employee.id === selectedEmployee);
                                        const currentKpi = currentStaff?.kpis.find(k => k.id === selectedKpi);
                                        const explanation = currentKpi ? getKpiExplanation(currentKpi.title) : null;
                                        
                                        if (!currentKpi || !explanation) return null;
                                        
                                        return (
                                            <div>
                                                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                                                    <BookOpen className="h-5 w-5 text-blue-600" />
                                                    KPI: {currentKpi.title}
                                                </h4>
                                                
                                                <div className="bg-white/80 dark:bg-slate-700/80 rounded-lg p-4 mb-4">
                                                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                                                        <strong>What this measures:</strong> {explanation.description}
                                                    </p>
                                                    <div className="mb-3">
                                                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">Key evaluation areas:</p>
                                                        <div className="flex flex-wrap gap-1">
                                                            {explanation.whatToLook.map((area, idx) => (
                                                                <span key={idx} className="inline-block bg-blue-100 dark:bg-blue-800/50 text-blue-700 dark:text-blue-300 px-2 py-1 rounded text-xs">
                                                                    {area}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="text-sm text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 p-2 rounded">
                                                        <strong>Context:</strong> {explanation.medicalContext}
                                                    </div>
                                                </div>
                                                
                                                {/* Detailed Rating Criteria */}
                                                <div className="bg-amber-50/80 dark:bg-amber-900/20 rounded-lg p-4">
                                                    <h5 className="font-medium text-amber-900 dark:text-amber-100 mb-3 flex items-center gap-2">
                                                        <Lightbulb className="h-4 w-4" />
                                                        Rating Guidelines
                                                    </h5>
                                                    <div className="space-y-2 text-sm">
                                                        {Object.entries(explanation.evaluationCriteria).reverse().map(([rating, criteria]) => (
                                                            <div key={rating} className="flex items-start gap-3">
                                                                <div className="flex items-center gap-1 min-w-fit">
                                                                    {Array.from({length: parseInt(rating)}, (_, i) => (
                                                                        <Star key={i} className="h-3 w-3 text-yellow-500 fill-current" />
                                                                    ))}
                                                                    {Array.from({length: 5 - parseInt(rating)}, (_, i) => (
                                                                        <Star key={i} className="h-3 w-3 text-gray-300" />
                                                                    ))}
                                                                </div>
                                                                <span className="text-amber-800 dark:text-amber-200 text-xs">{criteria}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })()}
                                </div>

                                {/* Form Content */}
                                <form onSubmit={handleSubmitFeedback} className="p-6 space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Supervisor Type
                                            </label>
                                            <select 
                                                value={data.supervisor_type}
                                                onChange={(e) => setData('supervisor_type', e.target.value as 'direct' | 'indirect')}
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-blue-400"
                                            >
                                                <option value="direct">Direct Supervisor</option>
                                                <option value="indirect">Indirect Supervisor</option>
                                            </select>
                                            {errors.supervisor_type && <p className="mt-1 text-sm text-red-600">{errors.supervisor_type}</p>}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Rating (1-5 stars)
                                            </label>
                                            <div className="flex items-center gap-2">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        type="button"
                                                        onClick={() => setData('rating', star)}
                                                        className={`p-1 rounded transition-colors ${
                                                            star <= data.rating 
                                                                ? 'text-yellow-500 hover:text-yellow-600' 
                                                                : 'text-gray-300 hover:text-gray-400 dark:text-gray-600 dark:hover:text-gray-500'
                                                        }`}
                                                    >
                                                        <Star className={`h-6 w-6 ${star <= data.rating ? 'fill-current' : ''}`} />
                                                    </button>
                                                ))}
                                                <span className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    {data.rating}/5 stars
                                                </span>
                                            </div>
                                            {errors.rating && <p className="mt-1 text-sm text-red-600">{errors.rating}</p>}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Feedback Comments
                                        </label>
                                        <textarea
                                            value={data.feedback_text}
                                            onChange={(e) => setData('feedback_text', e.target.value)}
                                            rows={5}
                                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:focus:border-blue-400"
                                            placeholder="Provide detailed feedback on the employee's performance. Consider the evaluation criteria shown above and be specific about strengths, areas for improvement, and recommendations."
                                        />
                                        {errors.feedback_text && <p className="mt-1 text-sm text-red-600">{errors.feedback_text}</p>}
                                        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                                            Tip: Use the evaluation criteria above to structure your feedback. Be specific and constructive.
                                        </p>
                                    </div>

                                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200/60 dark:border-slate-600">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShowFeedbackForm(false);
                                                setSelectedEmployee(null);
                                                setSelectedKpi(null);
                                                reset();
                                            }}
                                            className="rounded-lg border border-gray-300 bg-white px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-blue-600 px-6 py-2 text-sm font-medium text-white shadow-md hover:shadow-lg disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200"
                                        >
                                            <Send className="h-4 w-4" />
                                            {processing ? 'Submitting...' : 'Submit Feedback'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* KPI Dictionary Modal */}
                    {showDictionary && (
                        <KpiDictionary
                            isModal={true}
                            onClose={() => setShowDictionary(false)}
                        />
                    )}
                    {/* Task Dictionary Modal */}
                    {showTaskDictionary && (
                        <TaskDictionary
                            isModal={true}
                            onClose={() => setShowTaskDictionary(false)}
                        />
                    )}
                </div>
            </div>
        </AppLayout>
    );
}