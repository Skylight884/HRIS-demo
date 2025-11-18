import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage, router } from '@inertiajs/react';
import { 
  ArrowLeft, 
  Download, 
  FileText, 
  Share2,
  Calendar,
  BarChart3,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Info,
  Printer,
  Bookmark,
  MoreHorizontal,
  Eye,
  TrendingDown,
  Target,
  Award,
  CalendarDays,
  MapPin,
  Building,
  User,
  Mail,
  Phone,
  PieChart,
  LineChart
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Reports',
        href: '/reports',
    },
    {
        title: 'Report Details',
        href: '/reports', // This should go back to the reports list, not a specific detail page
    },
];

interface Report {
    id: number;
    title: string;
    description: string;
    category: string;
    generated_date: string;
    format: string;
    views: number;
    status: string;
}

interface PageProps {
    report: Report;
    [key: string]: any;
}

export default function ReportShow() {
    const { report } = usePage<PageProps>().props;

    // Status badge component
    const StatusBadge = ({ status }: { status: string }) => {
        switch (status) {
            case 'completed':
                return <Badge className="bg-green-100 text-green-800 hover:bg-green-100"><CheckCircle className="h-3 w-3 mr-1 inline" /> Completed</Badge>;
            case 'processing':
                return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100"><Clock className="h-3 w-3 mr-1 inline" /> Processing</Badge>;
            case 'failed':
                return <Badge className="bg-red-100 text-red-800 hover:bg-red-100"><XCircle className="h-3 w-3 mr-1 inline" /> Failed</Badge>;
            default:
                return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100"><Clock className="h-3 w-3 mr-1 inline" /> Pending</Badge>;
        }
    };

    // Generate report-specific content based on category
    const renderReportContent = () => {
        switch (report.category) {
            case 'Attendance':
                return (
                    <div className="space-y-8 pl-2">
                        {/* Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <Card className="border border-green-200 bg-gradient-to-br from-green-50 to-white shadow-sm">
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-medium text-green-700">On-Time Rate</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">94.2%</p>
                                            <div className="flex items-center mt-1">
                                                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                                                <span className="text-xs text-green-600">+2.3% from last month</span>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-green-100">
                                            <CheckCircle className="h-6 w-6 text-green-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-blue-200 bg-gradient-to-br from-blue-50 to-white shadow-sm">
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-medium text-blue-700">Late Arrivals</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">3.8%</p>
                                            <div className="flex items-center mt-1">
                                                <TrendingDown className="h-4 w-4 text-blue-600 mr-1" />
                                                <span className="text-xs text-blue-600">-0.7% from last month</span>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-blue-100">
                                            <Clock className="h-6 w-6 text-blue-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-orange-200 bg-gradient-to-br from-orange-50 to-white shadow-sm">
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-medium text-orange-700">Early Departures</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">1.5%</p>
                                            <div className="flex items-center mt-1">
                                                <TrendingDown className="h-4 w-4 text-orange-600 mr-1" />
                                                <span className="text-xs text-orange-600">-0.3% from last month</span>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-orange-100">
                                            <Calendar className="h-6 w-6 text-orange-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-red-200 bg-gradient-to-br from-red-50 to-white shadow-sm">
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-medium text-red-700">Absenteeism</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">0.5%</p>
                                            <div className="flex items-center mt-1">
                                                <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                                                <span className="text-xs text-red-600">-0.2% from last month</span>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-red-100">
                                            <XCircle className="h-6 w-6 text-red-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                        
                        {/* Charts Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                                        Monthly Attendance Trends
                                    </CardTitle>
                                    <CardDescription>Attendance patterns over the last 6 months</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-72">
                                        <Bar 
                                            data={{
                                                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                                                datasets: [
                                                    {
                                                        label: 'On Time %',
                                                        data: [92, 94, 95, 93, 96, 94],
                                                        backgroundColor: 'rgba(34, 197, 94, 0.8)',
                                                        borderColor: 'rgb(34, 197, 94)',
                                                        borderWidth: 1
                                                    },
                                                    {
                                                        label: 'Late %',
                                                        data: [5, 4, 3, 4, 2, 4],
                                                        backgroundColor: 'rgba(59, 130, 246, 0.8)',
                                                        borderColor: 'rgb(59, 130, 246)',
                                                        borderWidth: 1
                                                    },
                                                    {
                                                        label: 'Absent %',
                                                        data: [3, 2, 2, 3, 2, 2],
                                                        backgroundColor: 'rgba(239, 68, 68, 0.8)',
                                                        borderColor: 'rgb(239, 68, 68)',
                                                        borderWidth: 1
                                                    }
                                                ]
                                            }}
                                            options={{
                                                responsive: true,
                                                maintainAspectRatio: false,
                                                plugins: {
                                                    legend: {
                                                        position: 'top' as const,
                                                    }
                                                },
                                                scales: {
                                                    y: {
                                                        beginAtZero: true,
                                                        max: 100,
                                                        title: {
                                                            display: true,
                                                            text: 'Percentage (%)'
                                                        }
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <PieChart className="h-5 w-5 mr-2 text-purple-600" />
                                        Department Distribution
                                    </CardTitle>
                                    <CardDescription>Attendance rates by department</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-72">
                                        <Pie 
                                            data={{
                                                labels: ['Medical', 'Nursing', 'IT', 'Administration', 'Finance', 'Marketing'],
                                                datasets: [
                                                    {
                                                        label: 'Attendance Rate',
                                                        data: [96.5, 95.2, 94.8, 93.7, 92.1, 91.3],
                                                        backgroundColor: [
                                                            'rgba(34, 197, 94, 0.8)',
                                                            'rgba(59, 130, 246, 0.8)',
                                                            'rgba(168, 85, 247, 0.8)',
                                                            'rgba(234, 179, 8, 0.8)',
                                                            'rgba(249, 115, 22, 0.8)',
                                                            'rgba(20, 184, 166, 0.8)'
                                                        ],
                                                        borderColor: [
                                                            'rgb(34, 197, 94)',
                                                            'rgb(59, 130, 246)',
                                                            'rgb(168, 85, 247)',
                                                            'rgb(234, 179, 8)',
                                                            'rgb(249, 115, 22)',
                                                            'rgb(20, 184, 166)'
                                                        ],
                                                        borderWidth: 1
                                                    }
                                                ]
                                            }}
                                            options={{
                                                responsive: true,
                                                maintainAspectRatio: false,
                                                plugins: {
                                                    legend: {
                                                        position: 'right' as const,
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                        
                        {/* Department Performance */}
                        <Card className="border border-gray-200 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center text-lg">
                                    <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                                    Department Performance Analysis
                                </CardTitle>
                                <CardDescription>Detailed performance metrics by department</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-4">Top Performing Departments</h3>
                                        <div className="space-y-4">
                                            {[
                                                { dept: 'Medical', score: 96.5, trend: 'up', employees: 42 },
                                                { dept: 'Nursing', score: 95.2, trend: 'up', employees: 38 },
                                                { dept: 'IT', score: 94.8, trend: 'stable', employees: 15 },
                                                { dept: 'Administration', score: 93.7, trend: 'up', employees: 22 }
                                            ].map((item, index) => (
                                                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                                    <div>
                                                        <div className="flex items-center">
                                                            <span className="font-medium">{item.dept}</span>
                                                            {item.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-500 ml-2" />}
                                                            {item.trend === 'stable' && <span className="h-4 w-4 text-gray-400 ml-2">—</span>}
                                                        </div>
                                                        <p className="text-sm text-gray-600 mt-1">{item.employees} employees</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="font-bold text-lg">{item.score}%</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-4">Areas for Improvement</h3>
                                        <div className="space-y-4">
                                            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                                                <div className="flex justify-between">
                                                    <span className="font-medium">Finance Department</span>
                                                    <span className="font-bold text-orange-700">89.3%</span>
                                                </div>
                                                <p className="text-sm text-orange-600 mt-2">Late arrivals increased by 1.2% this month</p>
                                                <div className="flex items-center mt-2 text-xs text-orange-700">
                                                    <AlertCircle className="h-3 w-3 mr-1" />
                                                    <span>Requires attention</span>
                                                </div>
                                            </div>
                                            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                                                <div className="flex justify-between">
                                                    <span className="font-medium">Marketing</span>
                                                    <span className="font-bold text-orange-700">91.7%</span>
                                                </div>
                                                <p className="text-sm text-orange-600 mt-2">Absenteeism slightly above average</p>
                                                <div className="flex items-center mt-2 text-xs text-orange-700">
                                                    <AlertCircle className="h-3 w-3 mr-1" />
                                                    <span>Monitor closely</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                );
                
            case 'Finance':
                return (
                    <div className="space-y-8">
                        {/* Financial Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <Card className="border border-blue-200 bg-gradient-to-br from-blue-50 to-white shadow-sm">
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-medium text-blue-700">Total Revenue</p>
                                            <p className="text-2xl font-bold text-gray-900 mt-2">Rp 2.4B</p>
                                            <div className="flex items-center mt-1">
                                                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                                                <span className="text-xs text-green-600">+12.4% YoY</span>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-blue-100">
                                            <TrendingUp className="h-6 w-6 text-blue-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-green-200 bg-gradient-to-br from-green-50 to-white shadow-sm">
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-medium text-green-700">Net Profit</p>
                                            <p className="text-2xl font-bold text-gray-900 mt-2">Rp 420M</p>
                                            <div className="flex items-center mt-1">
                                                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                                                <span className="text-xs text-green-600">+8.2% YoY</span>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-green-100">
                                            <Award className="h-6 w-6 text-green-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-purple-200 bg-gradient-to-br from-purple-50 to-white shadow-sm">
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-medium text-purple-700">Operating Expenses</p>
                                            <p className="text-2xl font-bold text-gray-900 mt-2">Rp 1.98B</p>
                                            <div className="flex items-center mt-1">
                                                <TrendingUp className="h-4 w-4 text-orange-600 mr-1" />
                                                <span className="text-xs text-orange-600">+5.7% YoY</span>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-purple-100">
                                            <BarChart3 className="h-6 w-6 text-purple-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-orange-200 bg-gradient-to-br from-orange-50 to-white shadow-sm">
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-medium text-orange-700">Budget Utilization</p>
                                            <p className="text-2xl font-bold text-gray-900 mt-2">87.3%</p>
                                            <div className="flex items-center mt-1">
                                                <Target className="h-4 w-4 text-green-600 mr-1" />
                                                <span className="text-xs text-green-600">On Track</span>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-orange-100">
                                            <Target className="h-6 w-6 text-orange-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                        
                        {/* Financial Charts */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pl-2">
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <LineChart className="h-5 w-5 mr-2 text-blue-600" />
                                        Quarterly Financial Trends
                                    </CardTitle>
                                    <CardDescription>Revenue and profit trends over time</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-72">
                                        <Line 
                                            data={{
                                                labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024', 'Q1 2025', 'Q2 2025'],
                                                datasets: [
                                                    {
                                                        label: 'Revenue (Billion IDR)',
                                                        data: [2.1, 2.2, 2.3, 2.4, 2.35, 2.45],
                                                        borderColor: 'rgb(59, 130, 246)',
                                                        backgroundColor: 'rgba(59, 130, 246, 0.5)',
                                                        tension: 0.4,
                                                        fill: true
                                                    },
                                                    {
                                                        label: 'Profit (Billion IDR)',
                                                        data: [0.38, 0.39, 0.40, 0.42, 0.41, 0.43],
                                                        borderColor: 'rgb(34, 197, 94)',
                                                        backgroundColor: 'rgba(34, 197, 94, 0.5)',
                                                        tension: 0.4,
                                                        fill: true
                                                    }
                                                ]
                                            }}
                                            options={{
                                                responsive: true,
                                                maintainAspectRatio: false,
                                                plugins: {
                                                    legend: {
                                                        position: 'top' as const,
                                                    }
                                                },
                                                scales: {
                                                    y: {
                                                        beginAtZero: true,
                                                        title: {
                                                            display: true,
                                                            text: 'Amount (Billion IDR)'
                                                        }
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <BarChart3 className="h-5 w-5 mr-2 text-purple-600" />
                                        Department Budget Analysis
                                    </CardTitle>
                                    <CardDescription>Budget vs actual spending by department</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-72">
                                        <Bar 
                                            data={{
                                                labels: ['Medical', 'Nursing', 'IT', 'Finance', 'Administration', 'Marketing'],
                                                datasets: [
                                                    {
                                                        label: 'Budget (Million IDR)',
                                                        data: [800, 600, 150, 200, 100, 120],
                                                        backgroundColor: 'rgba(59, 130, 246, 0.8)',
                                                        borderColor: 'rgb(59, 130, 246)',
                                                        borderWidth: 1
                                                    },
                                                    {
                                                        label: 'Actual Spending (Million IDR)',
                                                        data: [780, 590, 155, 195, 95, 125],
                                                        backgroundColor: 'rgba(34, 197, 94, 0.8)',
                                                        borderColor: 'rgb(34, 197, 94)',
                                                        borderWidth: 1
                                                    }
                                                ]
                                            }}
                                            options={{
                                                responsive: true,
                                                maintainAspectRatio: false,
                                                plugins: {
                                                    legend: {
                                                        position: 'top' as const,
                                                    }
                                                },
                                                scales: {
                                                    y: {
                                                        beginAtZero: true,
                                                        title: {
                                                            display: true,
                                                            text: 'Amount (Million IDR)'
                                                        }
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                        
                        {/* Financial Insights */}
                        <Card className="border border-gray-200 shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center text-lg">
                                    <Info className="h-5 w-5 mr-2 text-blue-600" />
                                    Financial Insights & Recommendations
                                </CardTitle>
                                <CardDescription>Key findings and actionable recommendations</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                                        <div className="flex items-center">
                                            <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                                            <h4 className="font-semibold text-green-800">Positive Trend</h4>
                                        </div>
                                        <p className="text-sm text-green-700 mt-2">Revenue growth has consistently exceeded projections for the past 3 quarters.</p>
                                    </div>
                                    
                                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                                        <div className="flex items-center">
                                            <AlertCircle className="h-5 w-5 text-orange-600 mr-2" />
                                            <h4 className="font-semibold text-orange-800">Cost Monitoring</h4>
                                        </div>
                                        <p className="text-sm text-orange-700 mt-2">IT department spending is 3.3% above budget. Consider optimization measures.</p>
                                    </div>
                                    
                                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                        <div className="flex items-center">
                                            <TrendingUp className="h-5 w-5 text-blue-600 mr-2" />
                                            <h4 className="font-semibold text-blue-800">Opportunity</h4>
                                        </div>
                                        <p className="text-sm text-blue-700 mt-2">Marketing ROI has improved by 15% with new digital campaigns.</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                );
                
            case 'Performance':
                return (
                    <div className="space-y-8 pl-2">
                        {/* Performance Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Card className="border border-blue-200 bg-gradient-to-br from-blue-50 to-white shadow-sm">
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-medium text-blue-700">Average Score</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">87.4</p>
                                            <div className="flex items-center mt-1">
                                                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                                                <span className="text-xs text-green-600">+3.2 pts from last quarter</span>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-blue-100">
                                            <Target className="h-6 w-6 text-blue-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-green-200 bg-gradient-to-br from-green-50 to-white shadow-sm">
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-medium text-green-700">High Performers</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">24%</p>
                                            <div className="flex items-center mt-1">
                                                <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                                                <span className="text-xs text-green-600">+5% from last quarter</span>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-green-100">
                                            <Award className="h-6 w-6 text-green-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-purple-200 bg-gradient-to-br from-purple-50 to-white shadow-sm">
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-sm font-medium text-purple-700">Participation Rate</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">96%</p>
                                            <div className="flex items-center mt-1">
                                                <CheckCircle className="h-4 w-4 text-green-600 mr-1" />
                                                <span className="text-xs text-green-600">Excellent engagement</span>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-purple-100">
                                            <Users className="h-6 w-6 text-purple-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                        
                        {/* Performance Charts */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                                        Performance Distribution
                                    </CardTitle>
                                    <CardDescription>Distribution of employee performance scores</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-72">
                                        <Bar 
                                            data={{
                                                labels: ['90-100', '80-89', '70-79', '60-69', 'Below 60'],
                                                datasets: [
                                                    {
                                                        label: 'Number of Employees',
                                                        data: [45, 78, 32, 8, 2],
                                                        backgroundColor: [
                                                            'rgba(34, 197, 94, 0.8)',
                                                            'rgba(59, 130, 246, 0.8)',
                                                            'rgba(251, 191, 36, 0.8)',
                                                            'rgba(249, 115, 22, 0.8)',
                                                            'rgba(239, 68, 68, 0.8)'
                                                        ],
                                                        borderColor: [
                                                            'rgb(34, 197, 94)',
                                                            'rgb(59, 130, 246)',
                                                            'rgb(251, 191, 36)',
                                                            'rgb(249, 115, 22)',
                                                            'rgb(239, 68, 68)'
                                                        ],
                                                        borderWidth: 1
                                                    }
                                                ]
                                            }}
                                            options={{
                                                responsive: true,
                                                maintainAspectRatio: false,
                                                plugins: {
                                                    legend: {
                                                        display: false
                                                    }
                                                },
                                                scales: {
                                                    y: {
                                                        beginAtZero: true,
                                                        title: {
                                                            display: true,
                                                            text: 'Number of Employees'
                                                        }
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <LineChart className="h-5 w-5 mr-2 text-green-600" />
                                        Performance Trends
                                    </CardTitle>
                                    <CardDescription>Performance scores over the past 12 months</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-72">
                                        <Line 
                                            data={{
                                                labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                                                datasets: [
                                                    {
                                                        label: 'Average Performance Score',
                                                        data: [82, 83, 84, 85, 84, 86, 85, 86, 87, 86, 87, 87.4],
                                                        borderColor: 'rgb(34, 197, 94)',
                                                        backgroundColor: 'rgba(34, 197, 94, 0.5)',
                                                        tension: 0.4,
                                                        fill: true
                                                    }
                                                ]
                                            }}
                                            options={{
                                                responsive: true,
                                                maintainAspectRatio: false,
                                                plugins: {
                                                    legend: {
                                                        display: false
                                                    }
                                                },
                                                scales: {
                                                    y: {
                                                        beginAtZero: true,
                                                        title: {
                                                            display: true,
                                                            text: 'Performance Score'
                                                        }
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                        
                        {/* Department Comparison and Highlights */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                                        Department Performance Comparison
                                    </CardTitle>
                                    <CardDescription>Average scores by department</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {[
                                            { dept: 'Medical', score: 91.2, trend: 'up', employees: 42 },
                                            { dept: 'Nursing', score: 89.7, trend: 'up', employees: 38 },
                                            { dept: 'IT', score: 88.5, trend: 'stable', employees: 15 },
                                            { dept: 'Finance', score: 87.3, trend: 'up', employees: 12 },
                                            { dept: 'Administration', score: 84.7, trend: 'down', employees: 22 }
                                        ].map((item, index) => (
                                            <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                                                <div className="flex items-center">
                                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                                                        <span className="text-xs font-bold text-blue-800">{index + 1}</span>
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center">
                                                            <span className="font-medium">{item.dept}</span>
                                                            {item.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-500 ml-2" />}
                                                            {item.trend === 'down' && <TrendingDown className="h-4 w-4 text-red-500 ml-2" />}
                                                            {item.trend === 'stable' && <span className="h-4 w-4 text-gray-400 ml-2">—</span>}
                                                        </div>
                                                        <p className="text-xs text-gray-600">{item.employees} employees</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <span className="font-bold">{item.score}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                            
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <Award className="h-5 w-5 mr-2 text-yellow-600" />
                                        Individual Performance Highlights
                                    </CardTitle>
                                    <CardDescription>Top performers this quarter</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {[
                                            { name: 'Dr. Sarah Johnson', dept: 'Medical', score: 98.5, position: '1st' },
                                            { name: 'Robert Chen', dept: 'IT', score: 97.2, position: '2nd' },
                                            { name: 'Maria Garcia', dept: 'Nursing', score: 96.8, position: '3rd' }
                                        ].map((person, index) => (
                                            <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                                                <div className="flex items-center">
                                                    <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center mr-3">
                                                        <span className="text-xs font-bold text-yellow-800">{person.position}</span>
                                                    </div>
                                                    <div>
                                                        <div className="font-medium">{person.name}</div>
                                                        <p className="text-xs text-gray-600">{person.dept}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <span className="font-bold text-yellow-700">{person.score}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                );
                
            default:
                return (
                    <Card className="border border-gray-200 shadow-sm">
                        <CardHeader>
                            <CardTitle>Report Details</CardTitle>
                            <CardDescription>Comprehensive report analysis</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="prose max-w-none">
                                <p className="text-gray-700">
                                    This report provides detailed insights into the {report.category.toLowerCase()} metrics and performance indicators.
                                    The data has been analyzed and compiled to give you a comprehensive overview of the current status.
                                </p>
                                
                                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="p-4 bg-blue-50 rounded-lg">
                                        <h4 className="font-semibold text-blue-800">Key Metrics</h4>
                                        <p className="text-sm text-blue-700 mt-2">Critical performance indicators are displayed with visual charts.</p>
                                    </div>
                                    <div className="p-4 bg-green-50 rounded-lg">
                                        <h4 className="font-semibold text-green-800">Trend Analysis</h4>
                                        <p className="text-sm text-green-700 mt-2">Historical data comparison to identify patterns and growth.</p>
                                    </div>
                                    <div className="p-4 bg-purple-50 rounded-lg">
                                        <h4 className="font-semibold text-purple-800">Recommendations</h4>
                                        <p className="text-sm text-purple-700 mt-2">Actionable insights to improve performance and outcomes.</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                );
        }
    };

    return (
        <AppLayout
            breadcrumbs={breadcrumbs}
        >
            <Head title="Report Details" />
            
            {/* Back button and spacing improvements */}
            <div className="pt-6 pb-4 pl-4 pr-4 md:pl-6">
                <Button 
                    variant="outline" 
                    onClick={() => router.visit('/reports')}
                    className="mb-6"
                >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Reports
                </Button>
                
                <div className="space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{report.title}</h1>
                            <p className="text-gray-600 mt-1">{report.description}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <StatusBadge status={report.status} />
                            <Badge variant="outline" className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {new Date(report.generated_date).toLocaleDateString()}
                            </Badge>
                        </div>
                    </div>
                    
                    <Card className="border border-gray-200 shadow-sm">
                        <CardHeader>
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <CardTitle className="flex items-center">
                                        <FileText className="h-5 w-5 mr-2 text-blue-600" />
                                        Report Information
                                    </CardTitle>
                                    <CardDescription>Details and metadata about this report</CardDescription>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    <Button variant="outline" size="sm">
                                        <Download className="h-4 w-4 mr-2" />
                                        Export
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        <Printer className="h-4 w-4 mr-2" />
                                        Print
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        <Share2 className="h-4 w-4 mr-2" />
                                        Share
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        <Bookmark className="h-4 w-4 mr-2" />
                                        Save
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="flex items-center">
                                    <div className="p-2 rounded-full bg-blue-100 mr-3">
                                        <BarChart3 className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Format</p>
                                        <p className="font-medium">{report.format}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <div className="p-2 rounded-full bg-green-100 mr-3">
                                        <Eye className="h-5 w-5 text-green-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Views</p>
                                        <p className="font-medium">{report.views}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <div className="p-2 rounded-full bg-purple-100 mr-3">
                                        <CalendarDays className="h-5 w-5 text-purple-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Generated</p>
                                        <p className="font-medium">{new Date(report.generated_date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <div className="p-2 rounded-full bg-orange-100 mr-3">
                                        <Building className="h-5 w-5 text-orange-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Category</p>
                                        <p className="font-medium">{report.category}</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    
                    {/* Render category-specific content with proper spacing */}
                    <div className="mt-6 pl-2">
                        {renderReportContent()}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
