import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowLeft,
    Briefcase,
    CheckCircle,
    ChevronDown,
    ChevronUp,
    Clock,
    Download,
    Eye,
    FileText,
    Filter,
    GraduationCap,
    Mail,
    MapPin,
    Phone,
    Plus,
    Search,
    Star,
    User,
    UserCheck,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Recruitment & Selection',
        href: '/recruitment',
    },
    {
        title: 'Manager View',
        href: '/recruitment/manager',
    },
];

export default function ManagerRecruitment() {
    const [activeTab, setActiveTab] = useState('applications');
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [departmentFilter, setDepartmentFilter] = useState('all');
    const [showFilters, setShowFilters] = useState(false);

    const applications = [
        {
            id: 1,
            candidate_name: 'Sarah Johnson',
            position: 'Senior Software Engineer',
            department: 'Information Technology',
            email: 'sarah.johnson@email.com',
            phone: '+62 812-3456-7890',
            location: 'Jakarta, Indonesia',
            experience_years: 8,
            education: 'BS Computer Science, MS Software Engineering',
            status: 'reviewing',
            applied_date: '2024-01-15',
            skills: ['React', 'Node.js', 'Python', 'AWS', 'Docker'],
            rating: 4.5,
            nationality: 'Indonesia',
        },
        {
            id: 2,
            candidate_name: 'Michael Chen',
            position: 'Financial Analyst',
            department: 'Finance & Accounting',
            email: 'michael.chen@email.com',
            phone: '+62 813-4567-8901',
            location: 'Surabaya, Indonesia',
            experience_years: 12,
            education: 'BS Finance, MBA',
            status: 'interviewed',
            applied_date: '2024-01-10',
            skills: ['Financial Modeling', 'Excel', 'SAP', 'Risk Analysis'],
            rating: 4.8,
            nationality: 'Indonesia',
        },
        {
            id: 3,
            candidate_name: 'Ahmad Rahman',
            position: 'Marketing Manager',
            department: 'Marketing & Sales',
            email: 'ahmad.rahman@email.com',
            phone: '+62 814-5678-9012',
            location: 'Bandung, Indonesia',
            experience_years: 5,
            education: 'BS Marketing, Digital Marketing Certification',
            status: 'pending',
            applied_date: '2024-01-20',
            skills: ['Digital Marketing', 'Social Media', 'SEO', 'Brand Management'],
            rating: 4.2,
            nationality: 'Indonesia',
        },
        {
            id: 4,
            candidate_name: 'Emily Watson',
            position: 'HR Specialist',
            department: 'Human Resources',
            email: 'emily.watson@email.com',
            phone: '+44 20 7946 0958',
            location: 'London, UK',
            experience_years: 10,
            education: 'BS HR Management, PHR Certification',
            status: 'shortlisted',
            applied_date: '2024-01-18',
            skills: ['Recruitment', 'Employee Relations', 'HRIS', 'Training'],
            rating: 4.7,
            nationality: 'United Kingdom',
        },
        {
            id: 5,
            candidate_name: 'Budi Santoso',
            position: 'Frontend Developer',
            department: 'Information Technology',
            email: 'budi.santoso@email.com',
            phone: '+62 815-6789-0123',
            location: 'Semarang, Indonesia',
            experience_years: 3,
            education: 'BS Computer Science',
            status: 'pending',
            applied_date: '2024-01-22',
            skills: ['React', 'Vue.js', 'CSS', 'JavaScript', 'TypeScript'],
            rating: 4.2,
            nationality: 'Indonesia',
        },
        {
            id: 6,
            candidate_name: 'Lisa Wang',
            position: 'Accountant',
            department: 'Finance & Accounting',
            email: 'lisa.wang@email.com',
            phone: '+62 816-7890-1234',
            location: 'Medan, Indonesia',
            experience_years: 4,
            education: 'BS Accounting, CPA',
            status: 'reviewing',
            applied_date: '2024-01-25',
            skills: ['Financial Reporting', 'Tax Preparation', 'QuickBooks', 'Excel'],
            rating: 4.4,
            nationality: 'Indonesia',
        },
        {
            id: 7,
            candidate_name: 'David Park',
            position: 'Digital Marketing Specialist',
            department: 'Marketing & Sales',
            email: 'david.park@email.com',
            phone: '+62 817-8901-2345',
            location: 'Yogyakarta, Indonesia',
            experience_years: 6,
            education: 'BS Marketing, Google Ads Certification',
            status: 'interviewed',
            applied_date: '2024-01-28',
            skills: ['Google Ads', 'Facebook Ads', 'Analytics', 'Content Marketing'],
            rating: 4.6,
            nationality: 'Indonesia',
        },
        {
            id: 8,
            candidate_name: 'Siti Nurhaliza',
            position: 'Recruitment Coordinator',
            department: 'Human Resources',
            email: 'siti.nurhaliza@email.com',
            phone: '+62 818-9012-3456',
            location: 'Malang, Indonesia',
            experience_years: 2,
            education: 'BS Psychology',
            status: 'pending',
            applied_date: '2024-01-30',
            skills: ['Candidate Screening', 'Interview Coordination', 'ATS Management'],
            rating: 4.0,
            nationality: 'Indonesia',
        },
        {
            id: 9,
            candidate_name: 'Rizki Pratama',
            position: 'Backend Developer',
            department: 'Information Technology',
            email: 'rizki.pratama@email.com',
            phone: '+62 819-0123-4567',
            location: 'Palembang, Indonesia',
            experience_years: 5,
            education: 'BS Information Systems',
            status: 'shortlisted',
            applied_date: '2024-02-01',
            skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'Kubernetes'],
            rating: 4.5,
            nationality: 'Indonesia',
        },
        {
            id: 10,
            candidate_name: 'Nina Sari',
            position: 'Financial Controller',
            department: 'Finance & Accounting',
            email: 'nina.sari@email.com',
            phone: '+62 820-1234-5678',
            location: 'Denpasar, Indonesia',
            experience_years: 8,
            education: 'BS Finance, MBA',
            status: 'reviewing',
            applied_date: '2024-02-03',
            skills: ['Budget Planning', 'Financial Analysis', 'SAP', 'Risk Management'],
            rating: 4.7,
            nationality: 'Indonesia',
        },
        {
            id: 11,
            candidate_name: 'Ahmad Fauzi',
            position: 'Sales Manager',
            department: 'Marketing & Sales',
            email: 'ahmad.fauzi@email.com',
            phone: '+62 821-2345-6789',
            location: 'Makassar, Indonesia',
            experience_years: 7,
            education: 'BS Business Administration',
            status: 'interviewed',
            applied_date: '2024-02-05',
            skills: ['Sales Strategy', 'Team Leadership', 'CRM', 'Negotiation'],
            rating: 4.3,
            nationality: 'Indonesia',
        },
        {
            id: 12,
            candidate_name: 'Dewi Sartika',
            position: 'HR Manager',
            department: 'Human Resources',
            email: 'dewi.sartika@email.com',
            phone: '+62 822-3456-7890',
            location: 'Cirebon, Indonesia',
            experience_years: 9,
            education: 'BS HR Management, SHRM-CP',
            status: 'shortlisted',
            applied_date: '2024-02-07',
            skills: ['Strategic HR', 'Performance Management', 'Compensation', 'Benefits'],
            rating: 4.8,
            nationality: 'Indonesia',
        },
        {
            id: 13,
            candidate_name: 'Bambang Wijaya',
            position: 'DevOps Engineer',
            department: 'Information Technology',
            email: 'bambang.wijaya@email.com',
            phone: '+62 823-4567-8901',
            location: 'Tegal, Indonesia',
            experience_years: 6,
            education: 'BS Computer Engineering',
            status: 'pending',
            applied_date: '2024-02-09',
            skills: ['AWS', 'Terraform', 'Jenkins', 'Linux', 'Shell Scripting'],
            rating: 4.4,
            nationality: 'Indonesia',
        },
        {
            id: 14,
            candidate_name: 'Maya Indah',
            position: 'Tax Specialist',
            department: 'Finance & Accounting',
            email: 'maya.indah@email.com',
            phone: '+62 824-5678-9012',
            location: 'Kediri, Indonesia',
            experience_years: 5,
            education: 'BS Accounting, Tax Certification',
            status: 'reviewing',
            applied_date: '2024-02-11',
            skills: ['Tax Planning', 'Compliance', 'Tax Software', 'Regulations'],
            rating: 4.2,
            nationality: 'Indonesia',
        },
        {
            id: 15,
            candidate_name: 'Rudi Hartono',
            position: 'Brand Manager',
            department: 'Marketing & Sales',
            email: 'rudi.hartono@email.com',
            phone: '+62 825-6789-0123',
            location: 'Madiun, Indonesia',
            experience_years: 4,
            education: 'BS Marketing, Brand Management Certification',
            status: 'pending',
            applied_date: '2024-02-13',
            skills: ['Brand Strategy', 'Visual Identity', 'Market Research', 'Creative Direction'],
            rating: 4.1,
            nationality: 'Indonesia',
        },
        {
            id: 16,
            candidate_name: 'Sri Wahyuni',
            position: 'Training Specialist',
            department: 'Human Resources',
            email: 'sri.wahyuni@email.com',
            phone: '+62 826-7890-1234',
            location: 'Pekalongan, Indonesia',
            experience_years: 3,
            education: 'BS Education, Training Certification',
            status: 'reviewing',
            applied_date: '2024-02-15',
            skills: ['Training Design', 'E-learning', 'Assessment', 'Instructional Design'],
            rating: 4.0,
            nationality: 'Indonesia',
        },
        {
            id: 17,
            candidate_name: 'Eko Prasetyo',
            position: 'Data Scientist',
            department: 'Information Technology',
            email: 'eko.prasetyo@email.com',
            phone: '+62 827-8901-2345',
            location: 'Solo, Indonesia',
            experience_years: 7,
            education: 'BS Statistics, MS Data Science',
            status: 'shortlisted',
            applied_date: '2024-02-17',
            skills: ['Python', 'Machine Learning', 'SQL', 'Tableau', 'R'],
            rating: 4.6,
            nationality: 'Indonesia',
        },
        {
            id: 18,
            candidate_name: 'Lina Marlina',
            position: 'Auditor',
            department: 'Finance & Accounting',
            email: 'lina.marlina@email.com',
            phone: '+62 828-9012-3456',
            location: 'Tasikmalaya, Indonesia',
            experience_years: 6,
            education: 'BS Accounting, CIA Certification',
            status: 'interviewed',
            applied_date: '2024-02-19',
            skills: ['Internal Audit', 'Risk Assessment', 'Compliance', 'Report Writing'],
            rating: 4.3,
            nationality: 'Indonesia',
        },
        {
            id: 19,
            candidate_name: 'Agus Setiawan',
            position: 'E-commerce Manager',
            department: 'Marketing & Sales',
            email: 'agus.setiawan@email.com',
            phone: '+62 829-0123-4567',
            location: 'Cimahi, Indonesia',
            experience_years: 5,
            education: 'BS E-commerce, Digital Marketing Certification',
            status: 'pending',
            applied_date: '2024-02-21',
            skills: ['Shopify', 'Amazon', 'Inventory Management', 'Customer Service'],
            rating: 4.2,
            nationality: 'Indonesia',
        },
        {
            id: 20,
            candidate_name: 'Yuni Safitri',
            position: 'Compensation Analyst',
            department: 'Human Resources',
            email: 'yuni.safitri@email.com',
            phone: '+62 830-1234-5678',
            location: 'Banjar, Indonesia',
            experience_years: 4,
            education: 'BS HR Management, Compensation Certification',
            status: 'reviewing',
            applied_date: '2024-02-23',
            skills: ['Salary Surveys', 'Benefits Analysis', 'Payroll', 'Compensation Planning'],
            rating: 4.1,
            nationality: 'Indonesia',
        },
        {
            id: 21,
            candidate_name: 'Doni Kusuma',
            position: 'Network Engineer',
            department: 'Information Technology',
            email: 'doni.kusuma@email.com',
            phone: '+62 831-2345-6789',
            location: 'Garut, Indonesia',
            experience_years: 8,
            education: 'BS Network Engineering, CCNA',
            status: 'shortlisted',
            applied_date: '2024-02-25',
            skills: ['Cisco', 'Network Security', 'VPN', 'Firewall', 'Routing'],
            rating: 4.5,
            nationality: 'Indonesia',
        },
        {
            id: 22,
            candidate_name: 'Ratna Sari',
            position: 'Cost Accountant',
            department: 'Finance & Accounting',
            email: 'ratna.sari@email.com',
            phone: '+62 832-3456-7890',
            location: 'Sumedang, Indonesia',
            experience_years: 5,
            education: 'BS Accounting, Cost Management Certification',
            status: 'pending',
            applied_date: '2024-02-27',
            skills: ['Cost Analysis', 'Budgeting', 'Variance Analysis', 'Product Costing'],
            rating: 4.0,
            nationality: 'Indonesia',
        },
        {
            id: 23,
            candidate_name: 'Hendra Gunawan',
            position: 'Market Research Analyst',
            department: 'Marketing & Sales',
            email: 'hendra.gunawan@email.com',
            phone: '+62 833-4567-8901',
            location: 'Indramayu, Indonesia',
            experience_years: 3,
            education: 'BS Marketing, Research Methods',
            status: 'reviewing',
            applied_date: '2024-03-01',
            skills: ['Survey Design', 'Data Analysis', 'SPSS', 'Report Writing'],
            rating: 4.1,
            nationality: 'Indonesia',
        },
        {
            id: 24,
            candidate_name: 'Sari Indah',
            position: 'Employee Relations Specialist',
            department: 'Human Resources',
            email: 'sari.indah@email.com',
            phone: '+62 834-5678-9012',
            location: 'Majalengka, Indonesia',
            experience_years: 6,
            education: 'BS HR Management, Labor Law Certification',
            status: 'interviewed',
            applied_date: '2024-03-03',
            skills: ['Conflict Resolution', 'Labor Law', 'Employee Counseling', 'Policy Development'],
            rating: 4.4,
            nationality: 'Indonesia',
        },
        {
            id: 25,
            candidate_name: 'Joko Widodo',
            position: 'Mobile Developer',
            department: 'Information Technology',
            email: 'joko.widodo@email.com',
            phone: '+62 835-6789-0123',
            location: 'Kuningan, Indonesia',
            experience_years: 4,
            education: 'BS Computer Science, Mobile Development Certification',
            status: 'pending',
            applied_date: '2024-03-05',
            skills: ['React Native', 'Flutter', 'iOS', 'Android', 'Mobile UI/UX'],
            rating: 4.2,
            nationality: 'Indonesia',
        },
        {
            id: 26,
            candidate_name: 'Dewi Lestari',
            position: 'Treasury Analyst',
            department: 'Finance & Accounting',
            email: 'dewi.lestari@email.com',
            phone: '+62 836-7890-1234',
            location: 'Ciamis, Indonesia',
            experience_years: 7,
            education: 'BS Finance, Treasury Management',
            status: 'shortlisted',
            applied_date: '2024-03-07',
            skills: ['Cash Management', 'Investment', 'Risk Management', 'Financial Modeling'],
            rating: 4.6,
            nationality: 'Indonesia',
        },
        {
            id: 27,
            candidate_name: 'Budi Santoso',
            position: 'Product Marketing Manager',
            department: 'Marketing & Sales',
            email: 'budi.santoso@email.com',
            phone: '+62 837-8901-2345',
            location: 'Tasikmalaya, Indonesia',
            experience_years: 8,
            education: 'BS Marketing, MBA',
            status: 'reviewing',
            applied_date: '2024-03-09',
            skills: ['Product Strategy', 'Go-to-Market', 'Competitive Analysis', 'Product Launch'],
            rating: 4.5,
            nationality: 'Indonesia',
        },
        {
            id: 28,
            candidate_name: 'Siti Fatimah',
            position: 'HRIS Administrator',
            department: 'Human Resources',
            email: 'siti.fatimah@email.com',
            phone: '+62 838-9012-3456',
            location: 'Banjar, Indonesia',
            experience_years: 5,
            education: 'BS Information Systems, HRIS Certification',
            status: 'pending',
            applied_date: '2024-03-11',
            skills: ['Workday', 'BambooHR', 'Data Management', 'System Administration'],
            rating: 4.3,
            nationality: 'Indonesia',
        },
        {
            id: 29,
            candidate_name: 'Ahmad Rizki',
            position: 'Cloud Architect',
            department: 'Information Technology',
            email: 'ahmad.rizki@email.com',
            phone: '+62 839-0123-4567',
            location: 'Cimahi, Indonesia',
            experience_years: 9,
            education: 'BS Computer Science, AWS Solutions Architect',
            status: 'shortlisted',
            applied_date: '2024-03-13',
            skills: ['AWS', 'Azure', 'GCP', 'Microservices', 'Serverless'],
            rating: 4.7,
            nationality: 'Indonesia',
        },
        {
            id: 30,
            candidate_name: 'Nina Marlina',
            position: 'Financial Planning Analyst',
            department: 'Finance & Accounting',
            email: 'nina.marlina@email.com',
            phone: '+62 840-1234-5678',
            location: 'Garut, Indonesia',
            experience_years: 6,
            education: 'BS Finance, FP&A Certification',
            status: 'interviewed',
            applied_date: '2024-03-15',
            skills: ['Financial Planning', 'Forecasting', 'Budgeting', 'Excel', 'Power BI'],
            rating: 4.4,
            nationality: 'Indonesia',
        },
        {
            id: 31,
            candidate_name: 'Rizki Pratama',
            position: 'Social Media Manager',
            department: 'Marketing & Sales',
            email: 'rizki.pratama@email.com',
            phone: '+62 841-2345-6789',
            location: 'Sumedang, Indonesia',
            experience_years: 4,
            education: 'BS Communication, Social Media Marketing',
            status: 'pending',
            applied_date: '2024-03-17',
            skills: ['Instagram', 'Facebook', 'TikTok', 'Content Creation', 'Community Management'],
            rating: 4.1,
            nationality: 'Indonesia',
        },
        {
            id: 32,
            candidate_name: 'Dewi Sartika',
            position: 'Talent Acquisition Specialist',
            department: 'Human Resources',
            email: 'dewi.sartika@email.com',
            phone: '+62 842-3456-7890',
            location: 'Indramayu, Indonesia',
            experience_years: 5,
            education: 'BS HR Management, Recruiting Certification',
            status: 'reviewing',
            applied_date: '2024-03-19',
            skills: ['Sourcing', 'Interviewing', 'ATS', 'Employer Branding', 'Candidate Experience'],
            rating: 4.2,
            nationality: 'Indonesia',
        },
        {
            id: 33,
            candidate_name: 'Bambang Wijaya',
            position: 'QA Engineer',
            department: 'Information Technology',
            email: 'bambang.wijaya@email.com',
            phone: '+62 843-4567-8901',
            location: 'Majalengka, Indonesia',
            experience_years: 6,
            education: 'BS Computer Science, ISTQB Certification',
            status: 'shortlisted',
            applied_date: '2024-03-21',
            skills: ['Manual Testing', 'Automation', 'Selenium', 'JIRA', 'Test Planning'],
            rating: 4.3,
            nationality: 'Indonesia',
        },
        {
            id: 34,
            candidate_name: 'Maya Indah',
            position: 'Credit Analyst',
            department: 'Finance & Accounting',
            email: 'maya.indah@email.com',
            phone: '+62 844-5678-9012',
            location: 'Kuningan, Indonesia',
            experience_years: 5,
            education: 'BS Finance, Credit Analysis Certification',
            status: 'pending',
            applied_date: '2024-03-23',
            skills: ['Credit Risk', 'Financial Analysis', 'Underwriting', 'Risk Assessment'],
            rating: 4.0,
            nationality: 'Indonesia',
        },
        {
            id: 35,
            candidate_name: 'Rudi Hartono',
            position: 'Event Marketing Specialist',
            department: 'Marketing & Sales',
            email: 'rudi.hartono@email.com',
            phone: '+62 845-6789-0123',
            location: 'Ciamis, Indonesia',
            experience_years: 4,
            education: 'BS Event Management, Marketing Minor',
            status: 'reviewing',
            applied_date: '2024-03-25',
            skills: ['Event Planning', 'Sponsorship', 'Logistics', 'Marketing Coordination'],
            rating: 4.1,
            nationality: 'Indonesia',
        },
    ];

    const stats = {
        total_applications: 45,
        pending_review: 12,
        in_progress: 18,
        completed: 15,
        hired: 8,
        rejected: 7,
    };

    // Get unique departments for filters
    const departments = [...new Set(applications.map((app) => app.department))];

    // Filter applications based on current filters
    const filteredApplications = applications.filter((app) => {
        const matchesSearch =
            app.candidate_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.department.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
        const matchesDepartment = departmentFilter === 'all' || app.department === departmentFilter;

        return matchesSearch && matchesStatus && matchesDepartment;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'reviewing':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
            case 'interviewed':
                return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
            case 'shortlisted':
                return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
            case 'rejected':
                return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
            case 'hired':
                return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400';
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending':
                return <Clock className="h-4 w-4" />;
            case 'reviewing':
                return <AlertCircle className="h-4 w-4" />;
            case 'interviewed':
                return <UserCheck className="h-4 w-4" />;
            case 'shortlisted':
                return <CheckCircle className="h-4 w-4" />;
            case 'rejected':
                return <XCircle className="h-4 w-4" />;
            case 'hired':
                return <CheckCircle className="h-4 w-4" />;
            default:
                return <Clock className="h-4 w-4" />;
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Recruitment & Selection - Manager" />

            <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
                {/* Header */}
                <div className="border-b border-gray-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Recruitment & Selection</h1>
                                <p className="mt-1 text-gray-600 dark:text-gray-400">
                                    Manage applications, track recruitment status, and review candidate data
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
                                    <Plus className="h-4 w-4" />
                                    New Position
                                </button>
                                <button className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-50 dark:border-slate-600 dark:text-gray-300 dark:hover:bg-slate-700">
                                    <Download className="h-4 w-4" />
                                    Export
                                </button>
                                {/* Cool Back Button */}
                                <a
                                    href="/recruitment"
                                    className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-emerald-500 px-3 py-2 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:scale-105 hover:from-blue-600 hover:to-emerald-600 hover:shadow-xl active:scale-95"
                                >
                                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                                    Back
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                    <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
                        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Applications</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total_applications}</p>
                                </div>
                                <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900/30">
                                    <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Pending Review</p>
                                    <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.pending_review}</p>
                                </div>
                                <div className="rounded-lg bg-yellow-100 p-2 dark:bg-yellow-900/30">
                                    <Clock className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">In Progress</p>
                                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.in_progress}</p>
                                </div>
                                <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900/30">
                                    <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
                                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.completed}</p>
                                </div>
                                <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900/30">
                                    <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Hired</p>
                                    <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stats.hired}</p>
                                </div>
                                <div className="rounded-lg bg-emerald-100 p-2 dark:bg-emerald-900/30">
                                    <UserCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Rejected</p>
                                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.rejected}</p>
                                </div>
                                <div className="rounded-lg bg-red-100 p-2 dark:bg-red-900/30">
                                    <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
                        <div className="border-b border-gray-200 dark:border-slate-700">
                            <nav className="flex space-x-8 px-6">
                                <button
                                    onClick={() => setActiveTab('applications')}
                                    className={`border-b-2 px-1 py-4 text-sm font-medium transition ${
                                        activeTab === 'applications'
                                            ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                                            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                    }`}
                                >
                                    📋 Manajemen Lamaran Masuk
                                </button>
                                <button
                                    onClick={() => setActiveTab('status')}
                                    className={`border-b-2 px-1 py-4 text-sm font-medium transition ${
                                        activeTab === 'status'
                                            ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                                            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                    }`}
                                >
                                    📊 Status Proses Rekrutmen
                                </button>
                                <button
                                    onClick={() => setActiveTab('candidates')}
                                    className={`border-b-2 px-1 py-4 text-sm font-medium transition ${
                                        activeTab === 'candidates'
                                            ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                                            : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                    }`}
                                >
                                    👥 Data Kandidat
                                </button>
                            </nav>
                        </div>

                        <div className="p-6">
                            {/* Applications Management Tab */}
                            {activeTab === 'applications' && (
                                <div>
                                    <div className="mb-6 flex flex-col gap-4 sm:flex-row">
                                        <div className="flex-1">
                                            <div className="relative">
                                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
                                                <input
                                                    type="text"
                                                    placeholder="Search candidates, positions, or departments..."
                                                    value={searchTerm}
                                                    onChange={(e) => setSearchTerm(e.target.value)}
                                                    className="w-full rounded-lg border border-gray-300 py-2 pr-4 pl-10 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                                                />
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => setShowFilters(!showFilters)}
                                                className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-50 dark:border-slate-600 dark:text-gray-300 dark:hover:bg-slate-700"
                                            >
                                                <Filter className="h-4 w-4" />
                                                Filters
                                                {showFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Filter Section */}
                                    {showFilters && (
                                        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                                                <select
                                                    value={statusFilter}
                                                    onChange={(e) => setStatusFilter(e.target.value)}
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                                                >
                                                    <option value="all">All Statuses</option>
                                                    <option value="pending">Pending</option>
                                                    <option value="reviewing">Reviewing</option>
                                                    <option value="interviewed">Interviewed</option>
                                                    <option value="shortlisted">Shortlisted</option>
                                                    <option value="rejected">Rejected</option>
                                                    <option value="hired">Hired</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Department</label>
                                                <select
                                                    value={departmentFilter}
                                                    onChange={(e) => setDepartmentFilter(e.target.value)}
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                                                >
                                                    <option value="all">All Departments</option>
                                                    {departments.map((dept) => (
                                                        <option key={dept} value={dept}>
                                                            {dept}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    )}

                                    <div className="space-y-4">
                                        {filteredApplications.map((application) => (
                                            <div
                                                key={application.id}
                                                className="rounded-xl border border-gray-200 bg-white p-6 transition hover:shadow-md dark:border-slate-600 dark:bg-slate-700"
                                            >
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <div className="mb-3 flex items-center gap-4">
                                                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 font-semibold text-white">
                                                                {application.candidate_name
                                                                    .split(' ')
                                                                    .map((n) => n[0])
                                                                    .join('')}
                                                            </div>
                                                            <div>
                                                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                                                    {application.candidate_name}
                                                                </h3>
                                                                <p className="text-gray-600 dark:text-gray-400">
                                                                    {application.position} • {application.department}
                                                                </p>
                                                            </div>
                                                            <div
                                                                className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(application.status)}`}
                                                            >
                                                                {getStatusIcon(application.status)}
                                                                {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                                                            </div>
                                                        </div>

                                                        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
                                                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                                <Mail className="h-4 w-4" />
                                                                {application.email}
                                                            </div>
                                                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                                <Phone className="h-4 w-4" />
                                                                {application.phone}
                                                            </div>
                                                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                                <MapPin className="h-4 w-4" />
                                                                {application.location}
                                                            </div>
                                                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                                <Briefcase className="h-4 w-4" />
                                                                {application.experience_years} years
                                                            </div>
                                                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                                <User className="h-4 w-4" />
                                                                {application.nationality}
                                                            </div>
                                                        </div>

                                                        <div className="mb-4 flex items-center gap-4">
                                                            <div className="flex items-center gap-1">
                                                                <Star className="h-4 w-4 fill-current text-yellow-500" />
                                                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                                                    {application.rating}/5.0
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <GraduationCap className="h-4 w-4 text-gray-400" />
                                                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                                                    {application.education}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        <div className="flex flex-wrap gap-2">
                                                            {application.skills.map((skill, index) => (
                                                                <span
                                                                    key={index}
                                                                    className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                                                >
                                                                    {skill}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    <div className="ml-4 flex flex-col gap-2">
                                                        <Link
                                                            href={`/recruitment/manager/${application.id}`}
                                                            onClick={() => {
                                                                try {
                                                                    localStorage.setItem(
                                                                        'recruitment:selectedApplicant',
                                                                        JSON.stringify(application),
                                                                    );
                                                                } catch {}
                                                            }}
                                                            className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm text-white transition hover:bg-blue-700"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                            Lihat Detail
                                                        </Link>
                                                        <button className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50 dark:border-slate-600 dark:text-gray-300 dark:hover:bg-slate-600">
                                                            <Download className="h-4 w-4" />
                                                            Resume
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Recruitment Status Tab */}
                            {activeTab === 'status' && (
                                <div>
                                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                                        <div className="rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 p-6 dark:from-blue-900/20 dark:to-indigo-900/20">
                                            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Recruitment Pipeline</h3>
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-gray-600 dark:text-gray-400">Applications Received</span>
                                                    <span className="font-semibold text-gray-900 dark:text-white">{stats.total_applications}</span>
                                                </div>
                                                <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                    <div className="h-2 rounded-full bg-blue-600" style={{ width: '100%' }}></div>
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    <span className="text-gray-600 dark:text-gray-400">Under Review</span>
                                                    <span className="font-semibold text-gray-900 dark:text-white">
                                                        {stats.pending_review + stats.in_progress}
                                                    </span>
                                                </div>
                                                <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                    <div
                                                        className="h-2 rounded-full bg-yellow-500"
                                                        style={{
                                                            width: `${((stats.pending_review + stats.in_progress) / stats.total_applications) * 100}%`,
                                                        }}
                                                    ></div>
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    <span className="text-gray-600 dark:text-gray-400">Completed</span>
                                                    <span className="font-semibold text-gray-900 dark:text-white">{stats.completed}</span>
                                                </div>
                                                <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                    <div
                                                        className="h-2 rounded-full bg-green-500"
                                                        style={{ width: `${(stats.completed / stats.total_applications) * 100}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="rounded-xl bg-gradient-to-br from-green-50 to-emerald-100 p-6 dark:from-green-900/20 dark:to-emerald-900/20">
                                            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Department Performance</h3>
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-gray-600 dark:text-gray-400">Emergency Department</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm text-green-600 dark:text-green-400">85%</span>
                                                        <div className="h-2 w-20 rounded-full bg-gray-200 dark:bg-slate-600">
                                                            <div className="h-2 rounded-full bg-green-500" style={{ width: '85%' }}></div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-gray-600 dark:text-gray-400">Cardiology</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm text-blue-600 dark:text-blue-400">92%</span>
                                                        <div className="h-2 w-20 rounded-full bg-gray-200 dark:bg-slate-600">
                                                            <div className="h-2 rounded-full bg-blue-500" style={{ width: '92%' }}></div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-gray-600 dark:text-gray-400">Laboratory</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm text-purple-600 dark:text-purple-400">78%</span>
                                                        <div className="h-2 w-20 rounded-full bg-gray-200 dark:bg-slate-600">
                                                            <div className="h-2 rounded-full bg-purple-500" style={{ width: '78%' }}></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Candidate Data Tab */}
                            {activeTab === 'candidates' && (
                                <div>
                                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                                        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-slate-600 dark:bg-slate-700">
                                            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Demographics</h3>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">25-35 years</span>
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">45%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                        <div className="h-2 rounded-full bg-blue-500" style={{ width: '45%' }}></div>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">36-45 years</span>
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">35%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                        <div className="h-2 rounded-full bg-green-500" style={{ width: '35%' }}></div>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">46+ years</span>
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">20%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                        <div className="h-2 rounded-full bg-purple-500" style={{ width: '20%' }}></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-slate-600 dark:bg-slate-700">
                                            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Experience Levels</h3>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">0-2 years</span>
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">15%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                        <div className="h-2 rounded-full bg-red-500" style={{ width: '15%' }}></div>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">3-5 years</span>
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">30%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                        <div className="h-2 rounded-full bg-yellow-500" style={{ width: '30%' }}></div>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">6-10 years</span>
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">35%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                        <div className="h-2 rounded-full bg-blue-500" style={{ width: '35%' }}></div>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">10+ years</span>
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">20%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                        <div className="h-2 rounded-full bg-green-500" style={{ width: '20%' }}></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-slate-600 dark:bg-slate-700">
                                            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Education Levels</h3>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">Bachelor's</span>
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">40%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                        <div className="h-2 rounded-full bg-blue-500" style={{ width: '40%' }}></div>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">Master's</span>
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">35%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                        <div className="h-2 rounded-full bg-green-500" style={{ width: '35%' }}></div>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">Doctorate</span>
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">15%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                        <div className="h-2 rounded-full bg-purple-500" style={{ width: '15%' }}></div>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">Other</span>
                                                        <span className="text-sm font-medium text-gray-900 dark:text-white">10%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-600">
                                                        <div className="h-2 rounded-full bg-yellow-500" style={{ width: '10%' }}></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}












