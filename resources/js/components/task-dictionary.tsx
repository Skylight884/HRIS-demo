import React, { useState } from 'react';
import { 
    CheckSquare, 
    Search, 
    Target, 
    Users, 
    Award, 
    TrendingUp, 
    ChevronDown, 
    ChevronRight,
    Stethoscope,
    Building2,
    Star,
    Info,
    HelpCircle,
    FileText,
    Calendar,
    BarChart3,
    ClipboardList,
    Eye,
    Settings
} from 'lucide-react';

interface TaskDictionaryProps {
    isModal?: boolean;
    onClose?: () => void;
}

interface TaskItem {
    taskName: string;
    description: string;
    specificTasks: string[];
    evaluationCriteria: {
        whatToMeasure: string[];
        howToMeasure: string[];
        evaluationQuestions: string[];
    };
    examples: {
        excellent: string;
        average: string;
        poor: string;
    };
    ratingGuidelines: Record<string, string>;
}

interface TaskSection {
    title: string;
    icon: React.ReactElement;
    items: Record<string, TaskItem>;
}

type TaskDictionaryData = Record<string, TaskSection>;

// Author: Assistant - Task Dictionary Component with specific task breakdowns and evaluation methods
export default function TaskDictionary({ isModal = false, onClose }: TaskDictionaryProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

    const toggleSection = (sectionId: string) => {
        const newExpanded = new Set(expandedSections);
        if (newExpanded.has(sectionId)) {
            newExpanded.delete(sectionId);
        } else {
            newExpanded.add(sectionId);
        }
        setExpandedSections(newExpanded);
    };

    const taskDictionary: TaskDictionaryData = {
        // Medical Staff Tasks
        medical: {
            title: "Medical Staff Tasks & Evaluation",
            icon: <Stethoscope className="h-5 w-5" />,
            items: {
                "Patient-Care-Quality": {
                    taskName: "Patient Care Quality & Safety",
                    description: "All activities related to providing excellent medical care while maintaining patient safety standards.",
                    specificTasks: [
                        "Conducting thorough patient examinations and assessments",
                        "Following medical protocols and safety procedures",
                        "Maintaining accurate patient records and documentation",
                        "Communicating effectively with patients and families",
                        "Responding promptly to patient needs and concerns",
                        "Participating in patient safety initiatives and reporting",
                        "Ensuring proper hygiene and infection control measures",
                        "Coordinating care with other medical professionals"
                    ],
                    evaluationCriteria: {
                        whatToMeasure: [
                            "Patient satisfaction scores and feedback",
                            "Clinical outcome improvements",
                            "Safety incident reports and prevention",
                            "Documentation accuracy and completeness",
                            "Response time to patient calls/requests"
                        ],
                        howToMeasure: [
                            "Monthly patient satisfaction surveys",
                            "Review of patient charts and documentation",
                            "Safety audit reports and incident logs",
                            "Peer feedback and observation",
                            "Patient outcome tracking and recovery rates"
                        ],
                        evaluationQuestions: [
                            "Do patients consistently rate this staff member highly?",
                            "Are medical procedures performed correctly and safely?",
                            "Is documentation complete, accurate, and timely?",
                            "Does the staff member proactively identify safety risks?",
                            "How effectively does they communicate with patients?"
                        ]
                    },
                    examples: {
                        excellent: "Achieves 95%+ patient satisfaction, zero safety incidents, all documentation complete within 24 hours, receives positive peer feedback",
                        average: "Maintains 85-90% patient satisfaction, minimal safety issues, documentation mostly complete within 48 hours",
                        poor: "Below 80% patient satisfaction, multiple safety concerns, incomplete documentation, patient complaints"
                    },
                    ratingGuidelines: {
                        "5": "Exceptional patient care with 95%+ satisfaction, zero safety incidents, exemplary documentation",
                        "4": "Consistently good patient care with 90-94% satisfaction, minimal safety issues",
                        "3": "Adequate patient care with 85-89% satisfaction, meets basic safety requirements",
                        "2": "Below average care with 80-84% satisfaction, some safety concerns need addressing",
                        "1": "Poor patient care below 80% satisfaction, multiple safety issues requiring immediate improvement"
                    }
                },
                "Medical-Accuracy": {
                    taskName: "Medical Accuracy & Compliance",
                    description: "Ensuring precision in all medical procedures, diagnoses, and regulatory compliance activities.",
                    specificTasks: [
                        "Performing accurate diagnostic procedures and tests",
                        "Following established medical protocols and guidelines",
                        "Maintaining compliance with healthcare regulations",
                        "Participating in continuing medical education",
                        "Conducting quality assurance reviews",
                        "Updating medical knowledge and certifications",
                        "Implementing evidence-based medical practices",
                        "Reporting and documenting medical findings accurately"
                    ],
                    evaluationCriteria: {
                        whatToMeasure: [
                            "Diagnostic accuracy rates",
                            "Compliance audit results",
                            "Continuing education completion",
                            "Error rates and corrections",
                            "Regulatory compliance scores"
                        ],
                        howToMeasure: [
                            "Chart reviews and peer audits",
                            "Compliance inspection reports",
                            "Training completion certificates",
                            "Error tracking and analysis",
                            "Regulatory assessment scores"
                        ],
                        evaluationQuestions: [
                            "Are diagnoses consistently accurate and evidence-based?",
                            "Does the staff member stay current with medical standards?",
                            "Are all regulatory requirements being met?",
                            "How often are medical errors or corrections needed?",
                            "Is the staff member proactive about compliance?"
                        ]
                    },
                    examples: {
                        excellent: "98%+ diagnostic accuracy, 100% compliance scores, all certifications current, proactive in implementing new standards",
                        average: "90-95% diagnostic accuracy, meets most compliance requirements, certifications up to date",
                        poor: "Below 90% accuracy, compliance issues identified, missing certifications or training"
                    },
                    ratingGuidelines: {
                        "5": "98%+ accuracy, 100% compliance, all certifications current, leads improvement initiatives",
                        "4": "95-97% accuracy, strong compliance record, certifications maintained",
                        "3": "90-94% accuracy, meets basic compliance requirements, adequate training",
                        "2": "85-89% accuracy, some compliance gaps, training needs identified",
                        "1": "Below 85% accuracy, significant compliance issues, immediate training required"
                    }
                }
            }
        },

        // Corporate Staff Tasks
        corporate: {
            title: "Corporate & Administrative Tasks",
            icon: <Building2 className="h-5 w-5" />,
            items: {
                "Operational-Efficiency": {
                    taskName: "Operational Efficiency & Target Achievement",
                    description: "Managing administrative processes, meeting deadlines, and achieving departmental operational goals efficiently.",
                    specificTasks: [
                        "Processing administrative documents and requests",
                        "Managing departmental schedules and appointments",
                        "Coordinating meetings and administrative activities",
                        "Maintaining accurate records and databases",
                        "Handling customer service and inquiries",
                        "Supporting hospital operations and workflow",
                        "Managing inventory and supply coordination",
                        "Implementing process improvements and efficiency measures",
                        "Meeting monthly/quarterly departmental targets",
                        "Preparing reports and administrative documentation"
                    ],
                    evaluationCriteria: {
                        whatToMeasure: [
                            "Task completion rates and timeliness",
                            "Accuracy of processed documents and data",
                            "Customer/internal client satisfaction scores",
                            "Achievement of departmental targets and KPIs",
                            "Process improvement initiatives implemented",
                            "Error rates and quality of work output"
                        ],
                        howToMeasure: [
                            "Weekly task completion tracking",
                            "Document accuracy audits and reviews",
                            "Internal customer feedback surveys",
                            "Monthly target achievement reports",
                            "Process efficiency metrics and time tracking",
                            "Quality control checks and error logs"
                        ],
                        evaluationQuestions: [
                            "Are tasks consistently completed on time and accurately?",
                            "How efficiently does the employee handle their workload?",
                            "Do internal customers rate their service positively?",
                            "Are departmental targets being met consistently?",
                            "Does the employee identify and implement improvements?",
                            "How well does the employee manage multiple priorities?"
                        ]
                    },
                    examples: {
                        excellent: "Completes 95%+ of tasks on time, 98% accuracy rate, 90%+ customer satisfaction, exceeds monthly targets, suggests process improvements",
                        average: "Completes 85-90% of tasks on time, 90-95% accuracy, meets most monthly targets, adequate customer feedback",
                        poor: "Below 80% task completion, frequent errors, missed targets, customer complaints about service quality"
                    },
                    ratingGuidelines: {
                        "5": "Exceptional efficiency with 95%+ task completion, minimal errors, exceeds all targets, drives improvements",
                        "4": "High efficiency with 90-94% completion, low error rate, meets/exceeds most targets",
                        "3": "Good efficiency with 85-89% completion, acceptable error rate, meets basic targets",
                        "2": "Below average with 80-84% completion, some quality issues, struggles with some targets",
                        "1": "Poor efficiency below 80% completion, frequent errors, consistently misses targets"
                    }
                },
                "Professional-Development": {
                    taskName: "Professional Development & Quality",
                    description: "Continuous learning, skill enhancement, and maintaining high-quality work standards in administrative and support roles.",
                    specificTasks: [
                        "Completing required training programs and certifications",
                        "Attending workshops and professional development sessions",
                        "Learning new software systems and technologies",
                        "Improving communication and interpersonal skills",
                        "Developing problem-solving and analytical abilities",
                        "Maintaining professional appearance and conduct",
                        "Seeking feedback and implementing improvements",
                        "Mentoring junior staff when applicable",
                        "Staying updated with industry best practices",
                        "Participating in quality improvement initiatives"
                    ],
                    evaluationCriteria: {
                        whatToMeasure: [
                            "Training completion rates and scores",
                            "Skill assessment improvements over time",
                            "Quality of work output and presentation",
                            "Professional behavior and communication",
                            "Initiative in seeking learning opportunities",
                            "Application of new skills in daily work"
                        ],
                        howToMeasure: [
                            "Training records and completion certificates",
                            "Before/after skill assessments",
                            "Work quality reviews and peer feedback",
                            "Professional conduct evaluations",
                            "Self-directed learning tracking",
                            "Performance improvement documentation"
                        ],
                        evaluationQuestions: [
                            "Does the employee actively pursue learning opportunities?",
                            "Are new skills being applied effectively in their role?",
                            "Is the quality of work improving over time?",
                            "Does the employee maintain professional standards?",
                            "How well does the employee adapt to new processes?",
                            "Does the employee share knowledge with colleagues?"
                        ]
                    },
                    examples: {
                        excellent: "Completes 100% of required training, earns additional certifications, demonstrates clear skill progression, mentors others",
                        average: "Completes most required training on time, shows steady improvement, maintains professional standards",
                        poor: "Misses training deadlines, minimal skill development, quality issues in work output"
                    },
                    ratingGuidelines: {
                        "5": "Exceptional development with 100% training completion, additional certifications, clear skill growth",
                        "4": "Strong development with timely training completion, noticeable improvement, professional conduct",
                        "3": "Adequate development meeting basic requirements, steady progress, acceptable quality",
                        "2": "Below average development with some training gaps, slow improvement, quality concerns",
                        "1": "Poor development with missed training, minimal growth, significant quality issues"
                    }
                },
                "Cross-Department": {
                    taskName: "Cross-Department Support & Projects",
                    description: "Collaborating with other departments, supporting hospital-wide initiatives, and contributing to organizational success.",
                    specificTasks: [
                        "Participating in interdepartmental meetings and projects",
                        "Providing support to other departments when needed",
                        "Sharing information and resources across departments",
                        "Contributing to hospital-wide improvement initiatives",
                        "Facilitating communication between departments",
                        "Supporting emergency procedures and protocols",
                        "Participating in hospital events and activities",
                        "Assisting with special projects and assignments",
                        "Building positive relationships across departments",
                        "Contributing to organizational culture and teamwork"
                    ],
                    evaluationCriteria: {
                        whatToMeasure: [
                            "Participation in cross-departmental activities",
                            "Quality of collaboration and teamwork",
                            "Contribution to shared projects and goals",
                            "Feedback from other departments",
                            "Support provided during busy periods or emergencies",
                            "Initiative in building interdepartmental relationships"
                        ],
                        howToMeasure: [
                            "Project participation tracking",
                            "360-degree feedback from other departments",
                            "Collaboration effectiveness surveys",
                            "Peer nominations and recognition",
                            "Cross-departmental support documentation",
                            "Team project success metrics"
                        ],
                        evaluationQuestions: [
                            "Does the employee actively participate in cross-departmental work?",
                            "How effectively do they collaborate with other departments?",
                            "Are they helpful and supportive to colleagues outside their department?",
                            "Do other departments view them as a valuable team member?",
                            "How well do they handle shared responsibilities and projects?",
                            "Do they contribute positively to hospital culture?"
                        ]
                    },
                    examples: {
                        excellent: "Actively leads cross-departmental projects, receives excellent feedback from all departments, goes above and beyond to support others",
                        average: "Participates willingly in cross-departmental work, maintains good relationships, provides adequate support",
                        poor: "Minimal participation in shared activities, poor feedback from other departments, reluctant to provide support"
                    },
                    ratingGuidelines: {
                        "5": "Exceptional collaboration leading projects, outstanding feedback from all departments, exemplary support",
                        "4": "Strong collaboration with active participation, positive feedback, reliable support to others",
                        "3": "Good collaboration meeting expectations, adequate feedback, willing to help when asked",
                        "2": "Limited collaboration with minimal participation, mixed feedback, reluctant support",
                        "1": "Poor collaboration avoiding shared work, negative feedback, unwilling to support others"
                    }
                }
            }
        }
    };

    const filteredDictionary: TaskDictionaryData = Object.entries(taskDictionary).reduce((acc: TaskDictionaryData, [key, section]) => {
        if (searchTerm === '') {
            acc[key] = section;
            return acc;
        }

        const filteredItems = Object.entries(section.items).filter(([itemKey, item]) => {
            const searchLower = searchTerm.toLowerCase();
            return (
                item.taskName.toLowerCase().includes(searchLower) ||
                item.description.toLowerCase().includes(searchLower) ||
                item.specificTasks.some(task => task.toLowerCase().includes(searchLower)) ||
                itemKey.toLowerCase().includes(searchLower)
            );
        });

        if (filteredItems.length > 0) {
            acc[key] = {
                ...section,
                items: Object.fromEntries(filteredItems)
            };
        }

        return acc;
    }, {});

    const content = (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200/60 dark:border-slate-700">
            {/* Header */}
            <div className="p-6 border-b border-gray-200/60 dark:border-slate-700 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-t-xl">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center">
                            <ClipboardList className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                📋 Task Dictionary & Evaluation Guide
                            </h2>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Detailed breakdown of specific tasks and how to evaluate them
                            </p>
                        </div>
                    </div>
                    {isModal && onClose && (
                        <button
                            onClick={onClose}
                            className="rounded-lg p-2 hover:bg-white/60 dark:hover:bg-slate-700/60 transition-colors"
                        >
                            ✕
                        </button>
                    )}
                </div>

                {/* Search */}
                <div className="mt-4 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search tasks, activities, or evaluation criteria..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 bg-white/80 text-sm focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700/80 dark:text-white"
                    />
                </div>
            </div>

            {/* Content */}
            <div className="p-6 max-h-[70vh] overflow-y-auto">
                <div className="space-y-6">
                    {Object.entries(filteredDictionary).map(([sectionKey, section]) => (
                        <div key={sectionKey} className="border border-gray-200/60 dark:border-slate-600 rounded-xl overflow-hidden">
                            <button
                                onClick={() => toggleSection(sectionKey)}
                                className="w-full p-4 bg-gradient-to-r from-gray-50 to-green-50 dark:from-slate-700 dark:to-slate-600 hover:from-green-50 hover:to-blue-50 dark:hover:from-slate-600 dark:hover:to-slate-500 transition-all duration-200"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center text-white">
                                            {section.icon}
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white text-left">
                                            {section.title}
                                        </h3>
                                    </div>
                                    {expandedSections.has(sectionKey) ? (
                                        <ChevronDown className="h-5 w-5 text-gray-500" />
                                    ) : (
                                        <ChevronRight className="h-5 w-5 text-gray-500" />
                                    )}
                                </div>
                            </button>

                            {expandedSections.has(sectionKey) && (
                                <div className="p-4 bg-white dark:bg-slate-800 space-y-6">
                                    {Object.entries(section.items).map(([itemKey, item]) => (
                                        <div key={itemKey} className="border border-gray-100 dark:border-slate-700 rounded-lg p-6 bg-gradient-to-br from-white to-gray-50/50 dark:from-slate-800 dark:to-slate-700/50">
                                            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                                                <CheckSquare className="h-5 w-5 text-green-600" />
                                                {item.taskName}
                                            </h4>
                                            
                                            <div className="space-y-4">
                                                {/* Description */}
                                                <div>
                                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">📝 What This Role Involves:</p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 bg-blue-50/50 dark:bg-blue-900/20 p-3 rounded-lg">{item.description}</p>
                                                </div>

                                                {/* Specific Tasks */}
                                                <div>
                                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">✅ Specific Tasks & Activities:</p>
                                                    <div className="grid gap-2">
                                                        {item.specificTasks.map((task: string, idx: number) => (
                                                            <div key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-slate-700/50 p-2 rounded">
                                                                <span className="text-green-500 mt-0.5 flex-shrink-0">•</span>
                                                                <span>{task}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Evaluation Criteria */}
                                                <div className="bg-amber-50/80 dark:bg-amber-900/20 rounded-lg p-4">
                                                    <h5 className="font-medium text-amber-900 dark:text-amber-100 mb-3 flex items-center gap-2">
                                                        <Eye className="h-4 w-4" />
                                                        🎯 How to Evaluate This
                                                    </h5>
                                                    
                                                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                                                        <div>
                                                            <p className="font-medium text-amber-800 dark:text-amber-200 mb-2">What to Measure:</p>
                                                            <ul className="space-y-1">
                                                                {item.evaluationCriteria.whatToMeasure.map((measure: string, idx: number) => (
                                                                    <li key={idx} className="text-amber-700 dark:text-amber-300 text-xs">• {measure}</li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                        
                                                        <div>
                                                            <p className="font-medium text-amber-800 dark:text-amber-200 mb-2">How to Measure:</p>
                                                            <ul className="space-y-1">
                                                                {item.evaluationCriteria.howToMeasure.map((method: string, idx: number) => (
                                                                    <li key={idx} className="text-amber-700 dark:text-amber-300 text-xs">• {method}</li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                        
                                                        <div>
                                                            <p className="font-medium text-amber-800 dark:text-amber-200 mb-2">Questions to Ask:</p>
                                                            <ul className="space-y-1">
                                                                {item.evaluationCriteria.evaluationQuestions.map((question: string, idx: number) => (
                                                                    <li key={idx} className="text-amber-700 dark:text-amber-300 text-xs">• {question}</li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Performance Examples */}
                                                <div>
                                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">📊 Performance Examples:</p>
                                                    <div className="grid gap-3">
                                                        <div className="bg-green-50/80 dark:bg-green-900/20 p-3 rounded-lg">
                                                            <p className="font-medium text-green-800 dark:text-green-200 text-sm mb-1">⭐⭐⭐⭐⭐ Excellent Performance:</p>
                                                            <p className="text-green-700 dark:text-green-300 text-xs">{item.examples.excellent}</p>
                                                        </div>
                                                        <div className="bg-blue-50/80 dark:bg-blue-900/20 p-3 rounded-lg">
                                                            <p className="font-medium text-blue-800 dark:text-blue-200 text-sm mb-1">⭐⭐⭐ Average Performance:</p>
                                                            <p className="text-blue-700 dark:text-blue-300 text-xs">{item.examples.average}</p>
                                                        </div>
                                                        <div className="bg-red-50/80 dark:bg-red-900/20 p-3 rounded-lg">
                                                            <p className="font-medium text-red-800 dark:text-red-200 text-sm mb-1">⭐ Poor Performance:</p>
                                                            <p className="text-red-700 dark:text-red-300 text-xs">{item.examples.poor}</p>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Rating Guidelines */}
                                                <div>
                                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">⭐ Star Rating Guidelines:</p>
                                                    <div className="space-y-2">
                                                        {Object.entries(item.ratingGuidelines).reverse().map(([rating, guideline]) => (
                                                            <div key={rating} className="flex items-start gap-3 p-2 bg-green-50/50 dark:bg-green-900/20 rounded">
                                                                <div className="flex items-center gap-1 min-w-fit">
                                                                    {Array.from({length: parseInt(rating)}, (_, i) => (
                                                                        <Star key={i} className="h-3 w-3 text-yellow-500 fill-current" />
                                                                    ))}
                                                                    {Array.from({length: 5 - parseInt(rating)}, (_, i) => (
                                                                        <Star key={i} className="h-3 w-3 text-gray-300" />
                                                                    ))}
                                                                </div>
                                                                <span className="text-xs text-gray-700 dark:text-gray-300">{guideline}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {Object.keys(filteredDictionary).length === 0 && (
                    <div className="text-center py-12">
                        <HelpCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No results found</h3>
                        <p className="text-gray-600 dark:text-gray-400">Try different search terms or browse all categories.</p>
                    </div>
                )}
            </div>
        </div>
    );

    if (isModal) {
        return (
            <div className="fixed inset-0 bg-gradient-to-br from-green-200/40 via-blue-200/40 to-slate-300/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                <div className="max-w-7xl w-full max-h-[90vh] overflow-hidden">
                    {content}
                </div>
            </div>
        );
    }

    return content;
}