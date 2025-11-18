import React, { useState } from 'react';
import { 
    Book, 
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
    BarChart3
} from 'lucide-react';

interface KpiDictionaryProps {
    isModal?: boolean;
    onClose?: () => void;
}

interface DictionaryItem {
    term: string;
    definition: string;
    context: string;
    example?: string;
    evaluationAreas?: string[];
    characteristics?: string[];
    guidelines?: string[];
    criteria?: Record<string, string>;
}

interface DictionarySection {
    title: string;
    icon: React.ReactElement;
    items: Record<string, DictionaryItem>;
}

type DictionaryData = Record<string, DictionarySection>;

// Author: Assistant - KPI Dictionary Component with comprehensive definitions
export default function KpiDictionary({ isModal = false, onClose }: KpiDictionaryProps) {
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

    const kpiDictionary: DictionaryData = {
        // General Terms
        general: {
            title: "General KPI Terms",
            icon: <Book className="h-5 w-5" />,
            items: {
                "KPI": {
                    term: "Key Performance Indicator (KPI)",
                    definition: "Measurable values that demonstrate how effectively an individual, team, or organization achieves key business objectives.",
                    context: "Used to evaluate success at reaching targets and guide performance improvement decisions.",
                    example: "Patient satisfaction rate, revenue targets, efficiency metrics"
                },
                "Target": {
                    term: "Performance Target",
                    definition: "Specific, measurable goals that define the expected level of performance for a given KPI.",
                    context: "Targets should be SMART (Specific, Measurable, Achievable, Relevant, Time-bound).",
                    example: "Achieve 95% patient satisfaction rate by year-end"
                },
                "Weight": {
                    term: "KPI Weight (%)",
                    definition: "The relative importance of each KPI in calculating overall performance score, expressed as a percentage.",
                    context: "Higher weights indicate more critical KPIs. Total weights should equal 100%.",
                    example: "Department Goals: 40%, Individual Goals: 30%, Team Goals: 30%"
                },
                "Progress": {
                    term: "Current Progress",
                    definition: "The actual achievement level compared to the target, typically shown as a percentage or numeric value.",
                    context: "Indicates how close an employee is to meeting their KPI target.",
                    example: "78% achievement toward 85% target"
                }
            }
        },

        // Rating System
        rating: {
            title: "Rating & Evaluation System",
            icon: <Star className="h-5 w-5" />,
            items: {
                "5-Star": {
                    term: "5-Star Rating System",
                    definition: "Performance evaluation scale from 1 (poor) to 5 (excellent) stars used by supervisors to rate employee KPI achievement.",
                    context: "Provides standardized evaluation criteria across all departments and roles.",
                    example: "⭐⭐⭐⭐⭐ = Consistently exceeds expectations in all areas"
                },
                "Direct-Supervisor": {
                    term: "Direct Supervisor Rating",
                    definition: "Performance evaluation provided by the employee's immediate manager who oversees daily work activities.",
                    context: "Based on direct observation, regular interaction, and detailed knowledge of job requirements.",
                    example: "Department manager rating their team member's performance"
                },
                "Indirect-Supervisor": {
                    term: "Indirect Supervisor Rating",
                    definition: "Secondary evaluation from a higher-level supervisor who provides broader organizational perspective.",
                    context: "Focuses on cross-departmental collaboration, strategic alignment, and overall organizational contribution.",
                    example: "Director rating an employee from a different department"
                },
                "Dual-Feedback": {
                    term: "Dual Supervision System",
                    definition: "Performance evaluation approach using both direct and indirect supervisor feedback to provide comprehensive assessment.",
                    context: "Ensures balanced evaluation and reduces bias by incorporating multiple perspectives.",
                    example: "Combining department manager and medical director evaluations"
                }
            }
        },

        // Medical Staff KPIs
        medical: {
            title: "Medical Staff KPIs",
            icon: <Stethoscope className="h-5 w-5" />,
            items: {
                "Patient-Care": {
                    term: "Patient Care Quality & Safety",
                    definition: "Measures the standard of medical care provided, including patient satisfaction, safety protocols, and clinical outcomes.",
                    context: "Critical for medical staff evaluation, focusing on patient welfare and treatment effectiveness.",
                    example: "95% patient satisfaction, zero safety incidents, adherence to clinical protocols",
                    evaluationAreas: ["Patient satisfaction scores", "Clinical accuracy", "Safety protocol compliance", "Treatment outcomes"]
                },
                "Medical-Accuracy": {
                    term: "Medical Accuracy & Compliance",
                    definition: "Evaluates precision in medical procedures, diagnosis accuracy, and adherence to medical standards and regulations.",
                    context: "Essential for maintaining clinical excellence and regulatory compliance in healthcare settings.",
                    example: "98% diagnostic accuracy, 100% regulatory compliance, error-free procedures",
                    evaluationAreas: ["Diagnostic precision", "Procedure accuracy", "Regulatory compliance", "Documentation quality"]
                },
                "Team-Collaboration": {
                    term: "Interdisciplinary Team Collaboration",
                    definition: "Assesses ability to work effectively with doctors, nurses, technicians, and support staff in patient care.",
                    context: "Critical in healthcare where team coordination directly impacts patient outcomes.",
                    example: "90% team satisfaction, effective communication, seamless care transitions",
                    evaluationAreas: ["Communication skills", "Team cooperation", "Care coordination", "Professional relationships"]
                }
            }
        },

        // Corporate Staff KPIs
        corporate: {
            title: "Corporate & Administrative KPIs",
            icon: <Building2 className="h-5 w-5" />,
            items: {
                "Operational-Efficiency": {
                    term: "Operational Efficiency & Target Achievement",
                    definition: "Measures effectiveness in completing administrative tasks, meeting deadlines, and achieving departmental objectives.",
                    context: "Focuses on productivity, quality of work, and contribution to organizational goals.",
                    example: "85% efficiency rate, meeting project deadlines, achieving department targets",
                    evaluationAreas: ["Task completion rate", "Quality of deliverables", "Deadline adherence", "Resource utilization"]
                },
                "Professional-Development": {
                    term: "Professional Development & Quality",
                    definition: "Evaluates individual growth, skill enhancement, work quality standards, and continuous improvement efforts.",
                    context: "Important for career progression and maintaining high performance standards.",
                    example: "4.5/5.0 quality rating, completed training programs, skill certifications",
                    evaluationAreas: ["Skill development", "Work quality", "Learning initiatives", "Innovation contributions"]
                },
                "Cross-Department": {
                    term: "Cross-Department Support & Projects",
                    definition: "Assesses contribution to hospital-wide initiatives, interdepartmental collaboration, and support services.",
                    context: "Measures ability to work beyond immediate role to support overall organizational success.",
                    example: "90% project success rate, positive interdepartmental feedback, initiative leadership",
                    evaluationAreas: ["Project participation", "Collaboration quality", "Initiative leadership", "Support effectiveness"]
                }
            }
        },

        // Performance Categories
        categories: {
            title: "Performance Categories",
            icon: <BarChart3 className="h-5 w-5" />,
            items: {
                "Department-Goals": {
                    term: "Department Goals (40% Weight)",
                    definition: "Objectives specific to the employee's department that contribute to departmental success and organizational mission.",
                    context: "Highest weighted category reflecting the importance of departmental contribution.",
                    example: "Medical departments: patient care metrics; Administrative: operational efficiency",
                    characteristics: ["Department-specific targets", "Team-based objectives", "Organizational alignment", "Mission-critical outcomes"]
                },
                "Individual-Goals": {
                    term: "Individual Goals (30% Weight)",
                    definition: "Personal performance targets focusing on individual skills, growth, and job-specific responsibilities.",
                    context: "Measures personal effectiveness and professional development within role requirements.",
                    example: "Skill certifications, work quality ratings, personal productivity metrics",
                    characteristics: ["Personal skill development", "Job-specific performance", "Quality standards", "Individual growth"]
                },
                "Team-Goals": {
                    term: "Team/Project Goals (30% Weight)",
                    definition: "Collaborative objectives that require teamwork, cross-functional cooperation, and project participation.",
                    context: "Evaluates ability to work effectively with others and contribute to collective success.",
                    example: "Project success rates, team collaboration scores, cross-departmental initiatives",
                    characteristics: ["Collaboration skills", "Project contributions", "Team dynamics", "Collective achievements"]
                }
            }
        },

        // Evaluation Guidelines
        guidelines: {
            title: "Evaluation Guidelines",
            icon: <HelpCircle className="h-5 w-5" />,
            items: {
                "Direct-Guidelines": {
                    term: "Direct Supervisor Evaluation Guidelines",
                    definition: "Specific criteria and best practices for managers evaluating employees under their direct supervision.",
                    context: "Based on daily observation, regular interaction, and intimate knowledge of job requirements.",
                    example: "Focus on work quality, department requirements, and direct observation",
                    guidelines: [
                        "Focus on daily work quality and consistency",
                        "Consider department-specific requirements and challenges",
                        "Evaluate based on direct observation and documented performance",
                        "Assess job-specific skills and competencies",
                        "Review achievement of assigned tasks and projects"
                    ]
                },
                "Indirect-Guidelines": {
                    term: "Indirect Supervisor Evaluation Guidelines",
                    definition: "Framework for higher-level supervisors to evaluate employees from different departments or areas.",
                    context: "Provides broader organizational perspective while acknowledging limited direct observation.",
                    example: "Cross-departmental collaboration, organizational citizenship, and cultural fit assessment",
                    guidelines: [
                        "Focus on cross-departmental collaboration and communication",
                        "Evaluate organizational citizenship and cultural fit",
                        "Assess adaptability and flexibility in different contexts",
                        "Consider contribution to hospital-wide initiatives",
                        "Use standardized criteria when unsure about specific technical aspects"
                    ]
                },
                "Rating-Criteria": {
                    term: "Star Rating Criteria",
                    definition: "Standardized descriptions for each performance level in the 5-star rating system.",
                    context: "Ensures consistent evaluation across all supervisors and departments.",
                    example: "5 stars = Outstanding, 3 stars = Satisfactory, 1 star = Poor performance",
                    criteria: {
                        "5": "Outstanding performance - Consistently exceeds expectations, exceptional contribution, sets example for others",
                        "4": "Good performance - Meets expectations with areas of excellence, reliable and competent",
                        "3": "Satisfactory performance - Meets basic expectations consistently, average but acceptable",
                        "2": "Below average - Improvement needed in several areas, does not fully meet expectations",
                        "1": "Poor performance - Significant improvement required immediately, falls short of basic requirements"
                    }
                }
            }
        }
    };

    const filteredDictionary: DictionaryData = Object.entries(kpiDictionary).reduce((acc: DictionaryData, [key, section]) => {
        if (searchTerm === '') {
            acc[key] = section;
            return acc;
        }

        const filteredItems = Object.entries(section.items).filter(([itemKey, item]) => {
            const searchLower = searchTerm.toLowerCase();
            return (
                item.term.toLowerCase().includes(searchLower) ||
                item.definition.toLowerCase().includes(searchLower) ||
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
                            <FileText className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                📚 KPI Dictionary & Evaluation Guide
                            </h2>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Comprehensive definitions and guidelines for performance evaluation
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
                        placeholder="Search terms, definitions, or guidelines..."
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
                                <div className="p-4 bg-white dark:bg-slate-800 space-y-4">
                                    {Object.entries(section.items).map(([itemKey, item]) => (
                                        <div key={itemKey} className="border border-gray-100 dark:border-slate-700 rounded-lg p-4 bg-gradient-to-br from-white to-gray-50/50 dark:from-slate-800 dark:to-slate-700/50">
                                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                                                <Target className="h-4 w-4 text-blue-600" />
                                                {item.term}
                                            </h4>
                                            
                                            <div className="space-y-3">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Definition:</p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">{item.definition}</p>
                                                </div>

                                                <div>
                                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Context:</p>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400">{item.context}</p>
                                                </div>

                                                {item.example && (
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Example:</p>
                                                        <p className="text-sm text-blue-600 dark:text-blue-400 italic">{item.example}</p>
                                                    </div>
                                                )}

                                                {/* Special content for different types */}
                                                {item.evaluationAreas && (
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Key Evaluation Areas:</p>
                                                        <div className="flex flex-wrap gap-1">
                                                            {item.evaluationAreas.map((area: string, idx: number) => (
                                                                <span key={idx} className="inline-block bg-blue-100 dark:bg-blue-800/50 text-blue-700 dark:text-blue-300 px-2 py-1 rounded text-xs">
                                                                    {area}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {item.characteristics && (
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Key Characteristics:</p>
                                                        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                                            {item.characteristics.map((char: string, idx: number) => (
                                                                <li key={idx} className="flex items-start gap-2">
                                                                    <span className="text-blue-500 mt-1">•</span>
                                                                    {char}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}

                                                {item.guidelines && (
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Guidelines:</p>
                                                        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                                            {item.guidelines.map((guideline: string, idx: number) => (
                                                                <li key={idx} className="flex items-start gap-2">
                                                                    <span className="text-green-500 mt-1">✓</span>
                                                                    {guideline}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}

                                                {item.criteria && (
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Rating Criteria:</p>
                                                        <div className="space-y-2">
                                                            {Object.entries(item.criteria).reverse().map(([rating, description]) => (
                                                                <div key={rating} className="flex items-start gap-3 p-2 bg-amber-50/50 dark:bg-amber-900/20 rounded">
                                                                    <div className="flex items-center gap-1 min-w-fit">
                                                                        {Array.from({length: parseInt(rating)}, (_, i) => (
                                                                            <Star key={i} className="h-3 w-3 text-yellow-500 fill-current" />
                                                                        ))}
                                                                        {Array.from({length: 5 - parseInt(rating)}, (_, i) => (
                                                                            <Star key={i} className="h-3 w-3 text-gray-300" />
                                                                        ))}
                                                                    </div>
                                                                    <span className="text-xs text-gray-700 dark:text-gray-300">{description as string}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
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
                <div className="max-w-6xl w-full max-h-[90vh] overflow-hidden">
                    {content}
                </div>
            </div>
        );
    }

    return content;
}