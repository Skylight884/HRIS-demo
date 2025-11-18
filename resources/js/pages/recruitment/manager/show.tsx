import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowLeft,
    Briefcase,
    Calendar,
    CheckCircle,
    Clock,
    Download,
    Eye,
    FileText,
    Mail,
    MapPin,
    Phone,
    Star,
    User,
    UserCheck,
    XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Recruitment & Selection',
        href: '/recruitment',
    },
    {
        title: 'Manager View',
        href: '/recruitment/manager',
    },
    {
        title: 'Applicant Details',
        href: '#',
    },
];

// Mock applicant data - in real app this would come from props
const defaultApplicant = {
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
    resume_url: '#',
    photo_url: '/images/avatars/sarah-johnson.jpg',
    resume_content: {
        summary:
            'Experienced software engineer with 8+ years in full-stack development, specializing in modern web technologies and cloud infrastructure.',
        experience: [
            {
                company: 'TechCorp Indonesia',
                position: 'Senior Software Engineer',
                duration: '2020 - Present',
                achievements: [
                    'Led development of 5+ production applications using React, Node.js, and AWS',
                    'Mentored 3 junior developers and conducted code reviews',
                    'Implemented CI/CD pipelines reducing deployment time by 60%',
                ],
            },
            {
                company: 'Digital Solutions Ltd',
                position: 'Full Stack Developer',
                duration: '2018 - 2020',
                achievements: [
                    'Developed e-commerce platform serving 10,000+ users',
                    'Optimized database queries improving performance by 40%',
                    'Collaborated with UX team to implement responsive design',
                ],
            },
            {
                company: 'StartupXYZ',
                position: 'Frontend Developer',
                duration: '2016 - 2018',
                achievements: [
                    'Built React-based dashboard for data visualization',
                    'Integrated third-party APIs and payment gateways',
                    'Participated in agile development processes',
                ],
            },
        ],
        education: [
            {
                degree: 'MS Software Engineering',
                school: 'University of Technology',
                year: '2016',
                gpa: '3.8/4.0',
            },
            {
                degree: 'BS Computer Science',
                school: 'National University',
                year: '2014',
                gpa: '3.9/4.0',
            },
        ],
        technical_skills: {
            'Programming Languages': ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL'],
            Frontend: ['React', 'Vue.js', 'HTML5', 'CSS3', 'Sass', 'Tailwind CSS'],
            Backend: ['Node.js', 'Express', 'Python Flask', 'Java Spring Boot'],
            Database: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL'],
            'Cloud & DevOps': ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Git'],
            'Tools & Others': ['VS Code', 'Postman', 'JIRA', 'Figma', 'Adobe XD'],
        },
    },
    cover_letter:
        'Experienced software engineer with 8+ years in full-stack development. Passionate about creating scalable web applications and leading development teams.',
    previous_companies: ['TechCorp Indonesia', 'Digital Solutions Ltd', 'StartupXYZ'],
    certifications: ['AWS Certified Developer', 'Google Cloud Professional', 'Scrum Master'],
    languages: ['Indonesian (Native)', 'English (Fluent)', 'Mandarin (Basic)'],
    expected_salary: 'Rp 25,000,000 - Rp 35,000,000',
    availability: 'Immediate',
    interview_notes: [
        {
            date: '2024-01-20',
            interviewer: 'John Doe',
            notes: 'Strong technical skills, good communication. Recommended for next round.',
            rating: 4.5,
        },
        {
            date: '2024-01-25',
            interviewer: 'Jane Smith',
            notes: 'Excellent problem-solving abilities. Cultural fit assessment positive.',
            rating: 4.8,
        },
    ],
};

export default function ApplicantShow() {
    // Initialize from localStorage immediately to avoid showing the placeholder first
    const [applicant, setApplicant] = useState(() => {
        try {
            const raw = typeof window !== 'undefined' ? localStorage.getItem('recruitment:selectedApplicant') : null;
            if (raw) {
                const sel = JSON.parse(raw);
                return {
                    ...defaultApplicant,
                    ...sel,
                };
            }
        } catch {}
        return defaultApplicant;
    });

    const [showResume, setShowResume] = useState(false);
    const [showPhoto, setShowPhoto] = useState(false);
    const [showUpload, setShowUpload] = useState(false);
    const [uploadPreviewUrl, setUploadPreviewUrl] = useState<string | null>(null);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [photoUrl, setPhotoUrl] = useState<string | null>((applicant as any).photo_url || null);
    const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
    useEffect(() => {
        if (!toast) return;
        const t = setTimeout(() => setToast(null), 1800);
        return () => clearTimeout(t);
    }, [toast]);

    // If localStorage changes (e.g., opened in same tab), reflect it
    useEffect(() => {
        const onStorage = (e: StorageEvent) => {
            if (e.key === 'recruitment:selectedApplicant' && e.newValue) {
                try {
                    const sel = JSON.parse(e.newValue);
                    setApplicant((prev: any) => ({ ...prev, ...sel }));
                    if (sel.photo_url) setPhotoUrl(sel.photo_url);
                } catch {}
            }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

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
            <Head title={`${applicant.candidate_name} - Applicant Details`} />

            <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
                {/* Header */}
                <div className="border-b border-gray-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/recruitment/manager"
                                    className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-gray-700 transition hover:bg-gray-200 dark:bg-slate-700 dark:text-gray-300 dark:hover:bg-slate-600"
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                    Back
                                </Link>
                                <div className="flex items-center gap-4">
                                    {/* CV Photo */}
                                    <div className="relative">
                                        <div className="h-20 w-20 overflow-hidden rounded-full border-4 border-white shadow-lg dark:border-slate-700">
                                            {photoUrl ? (
                                                <img
                                                    src={photoUrl}
                                                    alt={`${applicant.candidate_name} photo`}
                                                    className="h-full w-full object-cover"
                                                    onError={(e) => {
                                                        // Fallback to initials if image fails to load
                                                        const target = e.target as HTMLImageElement;
                                                        target.style.display = 'none';
                                                        const parent = target.parentElement;
                                                        if (parent) {
                                                            parent.innerHTML = `
                                                                <div class="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-xl">
                                                                    ${applicant.candidate_name
                                                                        .split(' ')
                                                                        .map((n: string) => n[0])
                                                                        .join('')}
                                                                </div>
                                                            `;
                                                        }
                                                    }}
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-xl font-bold text-white">
                                                    {applicant.candidate_name
                                                        .split(' ')
                                                        .map((n: string) => n[0])
                                                        .join('')}
                                                </div>
                                            )}
                                        </div>
                                        {/* Status indicator dot */}
                                        <div className="absolute -right-1 -bottom-1 h-5 w-5 rounded-full border-2 border-white bg-green-500 dark:border-slate-700"></div>
                                    </div>
                                    <div>
                                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{applicant.candidate_name}</h1>
                                        <p className="mt-1 text-gray-600 dark:text-gray-400">
                                            {applicant.position} • {applicant.department}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span
                                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(applicant.status)}`}
                                >
                                    {getStatusIcon(applicant.status)}
                                    {applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)}
                                </span>
                                <button
                                    onClick={() => setShowResume(true)}
                                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
                                >
                                    <FileText className="h-4 w-4" />
                                    View Resume
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Main Content */}
                        <div className="space-y-8 lg:col-span-2">
                            {/* CV Photo & Basic Info */}
                            <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-800">
                                <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
                                    {/* Large CV Photo */}
                                    <div className="relative flex-shrink-0">
                                        <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-white shadow-xl dark:border-slate-700">
                                            {photoUrl ? (
                                                <img
                                                    src={photoUrl}
                                                    alt={`${applicant.candidate_name} photo`}
                                                    className="h-full w-full object-cover"
                                                    onError={(e) => {
                                                        // Fallback to initials if image fails to load
                                                        const target = e.target as HTMLImageElement;
                                                        target.style.display = 'none';
                                                        const parent = target.parentElement;
                                                        if (parent) {
                                                            parent.innerHTML = `
                                                                <div class="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-3xl">
                                                                    ${applicant.candidate_name
                                                                        .split(' ')
                                                                        .map((n: string) => n[0])
                                                                        .join('')}
                                                                </div>
                                                            `;
                                                        }
                                                    }}
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-3xl font-bold text-white">
                                                    {applicant.candidate_name
                                                        .split(' ')
                                                        .map((n: string) => n[0])
                                                        .join('')}
                                                </div>
                                            )}
                                        </div>
                                        {/* Status indicator dot */}
                                        <div className="absolute -right-2 -bottom-2 h-6 w-6 rounded-full border-2 border-white bg-green-500 dark:border-slate-700"></div>
                                    </div>

                                    {/* Basic Info */}
                                    <div className="flex-1 text-center md:text-left">
                                        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Basic Information</h2>
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            <div className="flex items-center gap-3">
                                                <Mail className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</p>
                                                    <p className="text-gray-900 dark:text-white">{applicant.email}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Phone className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Phone</p>
                                                    <p className="text-gray-900 dark:text-white">{applicant.phone}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <MapPin className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Location</p>
                                                    <p className="text-gray-900 dark:text-white">{applicant.location}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <User className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Nationality</p>
                                                    <p className="text-gray-900 dark:text-white">{applicant.nationality}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Calendar className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Applied Date</p>
                                                    <p className="text-gray-900 dark:text-white">{applicant.applied_date}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Briefcase className="h-5 w-5 text-gray-400" />
                                                <div>
                                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Experience</p>
                                                    <p className="text-gray-900 dark:text-white">{applicant.experience_years} years</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Skills */}
                            <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-800">
                                <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Skills & Expertise</h2>
                                <div className="flex flex-wrap gap-2">
                                    {(applicant.skills as string[]).map((skill: string, index: number) => (
                                        <span
                                            key={index}
                                            className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Education & Experience */}
                            <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-800">
                                <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Education & Experience</h2>
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-medium text-gray-900 dark:text-white">Education</h3>
                                        <p className="text-gray-600 dark:text-gray-400">{applicant.education}</p>
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900 dark:text-white">Previous Companies</h3>
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            {(applicant.previous_companies as string[]).map((company: string, index: number) => (
                                                <span
                                                    key={index}
                                                    className="rounded-lg bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-slate-700 dark:text-gray-300"
                                                >
                                                    {company}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900 dark:text-white">Certifications</h3>
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            {(applicant.certifications as string[]).map((cert: string, index: number) => (
                                                <span
                                                    key={index}
                                                    className="rounded-lg bg-green-100 px-3 py-1 text-sm text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                                >
                                                    {cert}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Cover Letter */}
                            <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-800">
                                <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Cover Letter</h2>
                                <p className="leading-relaxed text-gray-600 dark:text-gray-400">{applicant.cover_letter}</p>
                            </div>

                            {/* Interview Notes */}
                            <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-800">
                                <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Interview Notes</h2>
                                <div className="space-y-4">
                                    {applicant.interview_notes.map((note: any, index: number) => (
                                        <div key={index} className="border-l-4 border-blue-500 pl-4">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-medium text-gray-900 dark:text-white">{note.interviewer}</span>
                                                    <span className="text-sm text-gray-500 dark:text-gray-400">{note.date}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Star className="h-4 w-4 fill-current text-yellow-400" />
                                                    <span className="text-sm font-medium text-gray-900 dark:text-white">{note.rating}</span>
                                                </div>
                                            </div>
                                            <p className="mt-2 text-gray-600 dark:text-gray-400">{note.notes}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Rating & Status */}
                            <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-800">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Rating & Status</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Overall Rating</span>
                                        <div className="flex items-center gap-1">
                                            <Star className="h-5 w-5 fill-current text-yellow-400" />
                                            <span className="font-semibold text-gray-900 dark:text-white">{applicant.rating}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</span>
                                        <span
                                            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${getStatusColor(applicant.status)}`}
                                        >
                                            {getStatusIcon(applicant.status)}
                                            {applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Photo Management */}
                            <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-800">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Photo Management</h3>
                                <div className="space-y-3">
                                    <button
                                        onClick={() => setShowPhoto(true)}
                                        className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
                                    >
                                        <Eye className="mr-2 inline h-4 w-4" />
                                        View Full Photo
                                    </button>
                                    <button className="w-full rounded-lg bg-gray-600 px-4 py-2 text-white transition hover:bg-gray-700">
                                        <Mail className="mr-2 inline h-4 w-4" />
                                        Request New Photo
                                    </button>
                                    <button
                                        onClick={() => {
                                            setShowUpload(true);
                                            setUploadPreviewUrl(null);
                                            setUploadError(null);
                                        }}
                                        className="w-full rounded-lg bg-purple-600 px-4 py-2 text-white transition hover:bg-purple-700"
                                    >
                                        <User className="mr-2 inline h-4 w-4" />
                                        Update Photo
                                    </button>
                                </div>
                            </div>

                            {/* Additional Details */}
                            <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-800">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Additional Details</h3>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Languages</p>
                                        <div className="mt-2 space-y-1">
                                            {(applicant.languages as string[]).map((language: string, index: number) => (
                                                <p key={index} className="text-sm text-gray-900 dark:text-white">
                                                    {language}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Expected Salary</p>
                                        <p className="text-sm text-gray-900 dark:text-white">{applicant.expected_salary}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Availability</p>
                                        <p className="text-sm text-gray-900 dark:text-white">{applicant.availability}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-800">
                                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Actions</h3>
                                <div className="space-y-3">
                                    <button className="w-full rounded-lg bg-green-600 px-4 py-2 text-white transition hover:bg-green-700">
                                        Shortlist Candidate
                                    </button>
                                    <button className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
                                        Schedule Interview
                                    </button>
                                    <button className="w-full rounded-lg bg-yellow-600 px-4 py-2 text-white transition hover:bg-yellow-700">
                                        Request More Info
                                    </button>
                                    <button className="w-full rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700">
                                        Reject Application
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Resume Modal */}
                {showResume && (
                    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 backdrop-blur-sm">
                        <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white shadow-2xl dark:bg-slate-800">
                            {/* Modal Header */}
                            <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
                                <div className="flex items-center gap-3">
                                    <FileText className="h-6 w-6 text-blue-600" />
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">{applicant.candidate_name} - Resume</h2>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => {
                                            if (applicant.resume_url && applicant.resume_url !== '#') {
                                                window.open(applicant.resume_url, '_blank', 'noopener');
                                            } else {
                                                alert('Resume file not available yet.');
                                            }
                                        }}
                                        className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white transition hover:bg-green-700"
                                    >
                                        <Download className="h-4 w-4" />
                                        Download PDF
                                    </button>
                                    <button
                                        onClick={() => setShowResume(false)}
                                        className="rounded-lg bg-gray-100 p-2 text-gray-600 transition hover:bg-gray-200 dark:bg-slate-700 dark:text-gray-300 dark:hover:bg-slate-600"
                                    >
                                        <XCircle className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Modal Content */}
                            <div className="p-6">
                                {/* Summary */}
                                <div className="mb-8">
                                    <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">Professional Summary</h3>
                                    <p className="leading-relaxed text-gray-600 dark:text-gray-400">{applicant.resume_content.summary}</p>
                                </div>

                                {/* Experience */}
                                <div className="mb-8">
                                    <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Professional Experience</h3>
                                    <div className="space-y-6">
                                        {applicant.resume_content.experience.map((exp: any, index: number) => (
                                            <div key={index} className="border-l-4 border-blue-500 pl-4">
                                                <div className="mb-2">
                                                    <h4 className="font-semibold text-gray-900 dark:text-white">{exp.position}</h4>
                                                    <p className="text-blue-600 dark:text-blue-400">{exp.company}</p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">{exp.duration}</p>
                                                </div>
                                                <ul className="list-inside list-disc space-y-1">
                                                    {exp.achievements.map((achievement: string, idx: number) => (
                                                        <li key={idx} className="text-sm text-gray-600 dark:text-gray-400">
                                                            {achievement}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Education */}
                                <div className="mb-8">
                                    <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Education</h3>
                                    <div className="space-y-4">
                                        {applicant.resume_content.education.map((edu: any, index: number) => (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between border-b border-gray-200 pb-2 dark:border-slate-700"
                                            >
                                                <div>
                                                    <h4 className="font-semibold text-gray-900 dark:text-white">{edu.degree}</h4>
                                                    <p className="text-gray-600 dark:text-gray-400">{edu.school}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">{edu.year}</p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">GPA: {edu.gpa}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Technical Skills */}
                                <div className="mb-8">
                                    <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Technical Skills</h3>
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        {Object.entries(applicant.resume_content.technical_skills as Record<string, string[]>).map(
                                            ([category, skills]) => (
                                                <div key={category}>
                                                    <h4 className="mb-2 font-medium text-gray-900 dark:text-white">{category}</h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {skills.map((skill: string, index: number) => (
                                                            <span
                                                                key={index}
                                                                className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                                            >
                                                                {skill}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                </div>

                                {/* Contact Information */}
                                <div className="border-t border-gray-200 pt-6 dark:border-slate-700">
                                    <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">Contact Information</h3>
                                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                        <div className="flex items-center gap-2">
                                            <Mail className="h-4 w-4 text-gray-400" />
                                            <span className="text-gray-600 dark:text-gray-400">{applicant.email}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Phone className="h-4 w-4 text-gray-400" />
                                            <span className="text-gray-600 dark:text-gray-400">{applicant.phone}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4 text-gray-400" />
                                            <span className="text-gray-600 dark:text-gray-400">{applicant.location}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <User className="h-4 w-4 text-gray-400" />
                                            <span className="text-gray-600 dark:text-gray-400">{applicant.nationality}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {/* Full Photo Modal */}
                {showPhoto && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
                        <div className="relative max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl dark:bg-slate-800">
                            <button
                                onClick={() => setShowPhoto(false)}
                                className="absolute top-3 right-3 rounded-full bg-white/80 p-1 text-gray-700 shadow hover:bg-white dark:bg-slate-700 dark:text-gray-200"
                                aria-label="Close"
                            >
                                <XCircle className="h-6 w-6" />
                            </button>
                            <div className="flex items-center justify-center bg-gray-50 p-6 dark:bg-slate-900">
                                {uploadPreviewUrl || photoUrl ? (
                                    <img
                                        src={uploadPreviewUrl || photoUrl || ''}
                                        alt={`${applicant.candidate_name} photo`}
                                        className="max-h-[70vh] w-auto rounded-lg object-contain"
                                        onError={(e) => {
                                            // If server URL fails, but we have preview, keep preview visible
                                            const img = e.target as HTMLImageElement;
                                            if (uploadPreviewUrl) {
                                                img.src = uploadPreviewUrl;
                                                return;
                                            }
                                        }}
                                    />
                                ) : (
                                    <div className="flex h-64 w-64 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-5xl font-bold text-white">
                                        {applicant.candidate_name
                                            .split(' ')
                                            .map((n: string) => n[0])
                                            .join('')}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Upload Photo Modal */}
                {showUpload && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
                        <div className="w-full max-w-xl rounded-xl bg-white p-6 shadow-2xl dark:bg-slate-800">
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Update Photo</h3>
                                <button
                                    onClick={() => setShowUpload(false)}
                                    className="rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 dark:bg-slate-700 dark:text-gray-300 dark:hover:bg-slate-600"
                                    aria-label="Close"
                                >
                                    <XCircle className="h-5 w-5" />
                                </button>
                            </div>
                            <div className="space-y-4">
                                <input
                                    type="file"
                                    accept="image/png,image/jpeg"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0] || null;
                                        setUploadError(null);
                                        setUploadPreviewUrl(null);
                                        if (!file) return;
                                        if (!['image/png', 'image/jpeg'].includes(file.type)) {
                                            setUploadError('Only PNG or JPG allowed.');
                                            return;
                                        }
                                        if (file.size > 3 * 1024 * 1024) {
                                            setUploadError('Max size 3MB.');
                                            return;
                                        }
                                        const reader = new FileReader();
                                        reader.onload = () => setUploadPreviewUrl(reader.result as string);
                                        reader.readAsDataURL(file);
                                    }}
                                    className="w-full rounded-lg border border-gray-300 p-2 text-sm dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                                />
                                {uploadError && <p className="text-sm text-red-600">{uploadError}</p>}
                                {uploadPreviewUrl && (
                                    <div className="flex items-center justify-center">
                                        <img src={uploadPreviewUrl} alt="Preview" className="max-h-64 w-auto rounded-lg object-contain" />
                                    </div>
                                )}
                                <div className="flex justify-end gap-2">
                                    <button
                                        onClick={() => setShowUpload(false)}
                                        className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50 dark:border-slate-600 dark:text-gray-300 dark:hover:bg-slate-700"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        disabled={!uploadPreviewUrl || isUploading}
                                        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-white ${uploadPreviewUrl && !isUploading ? 'bg-purple-600 hover:bg-purple-700' : 'bg-purple-400 opacity-60'}`}
                                        onClick={async () => {
                                            try {
                                                setIsUploading(true);
                                                const input = document.querySelector<HTMLInputElement>(
                                                    'input[type="file"][accept="image/png,image/jpeg"]',
                                                );
                                                if (!input || !input.files || input.files.length === 0) return;
                                                const file = input.files[0];
                                                const formData = new FormData();
                                                formData.append('photo', file);

                                                const response = await fetch(`/recruitment/manager/${applicant.id}/photo`, {
                                                    method: 'POST',
                                                    headers: {
                                                        'X-Requested-With': 'XMLHttpRequest',
                                                        'X-CSRF-TOKEN':
                                                            (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || '',
                                                    },
                                                    credentials: 'same-origin',
                                                    body: formData,
                                                });
                                                if (!response.ok) {
                                                    const err = await response.json().catch(() => ({}));
                                                    throw new Error(err.message || 'Upload failed');
                                                }
                                                const data = await response.json();
                                                if (data?.url) {
                                                    // Bust cache so the fresh image shows immediately
                                                    const cacheBusted = `${data.url}${data.url.includes('?') ? '&' : '?'}t=${Date.now()}`;
                                                    setPhotoUrl(cacheBusted);
                                                    setShowUpload(false);
                                                    setShowPhoto(true);
                                                    setToast({ type: 'success', message: 'Photo uploaded successfully' });
                                                }
                                            } catch (e: any) {
                                                setUploadError(e?.message || 'Upload failed');
                                                setToast({ type: 'error', message: e?.message || 'Upload failed' });
                                            } finally {
                                                setIsUploading(false);
                                            }
                                        }}
                                    >
                                        {isUploading && (
                                            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                                            </svg>
                                        )}
                                        {isUploading ? 'Saving...' : 'Save Photo'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            {toast && (
                <div className="fixed right-6 bottom-6 z-50">
                    <div
                        className={`transform rounded-lg px-4 py-3 text-sm shadow-lg transition-all duration-300 ${
                            toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                        }`}
                    >
                        {toast.message}
                    </div>
                </div>
            )}
        </AppLayout>
    );
}












