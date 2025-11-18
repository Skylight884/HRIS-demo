import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage, router } from '@inertiajs/react';
import { 
  ArrowUpRight, 
  Award, 
  BarChart3, 
  Download, 
  Eye, 
  FileText, 
  TrendingUp, 
  Users, 
  Calendar, 
  Clock, 
  DollarSign, 
  Search,
  ChevronDown,
  PieChart,
  LineChart,
  BarChart,
  Activity,
  Filter,
  RefreshCw,
  Share2,
  AlertCircle,
  CheckCircle,
  XCircle,
  Info
} from 'lucide-react';
import { useState, useEffect } from 'react';
// Chart.js imports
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
        title: 'Laporan & Analytics',
        href: '/reports',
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

interface Category {
    name: string;
    count: number;
    color: string;
}

interface PopularReport {
    id: number;
    title: string;
    views: number;
    category: string;
}

interface ChartData {
    attendanceTrend: {
        labels: string[];
        data: number[];
    };
    departmentDistribution: {
        labels: string[];
        data: number[];
    };
    leaveRequests: {
        labels: string[];
        data: number[];
    };
    performanceTrend: {
        labels: string[];
        data: number[];
    };
}

interface Stats {
    totalReports: number;
    analyticsDashboards: number;
    totalExports: number;
    keyInsights: number;
    totalEmployees: number;
    totalAttendance: number;
    totalLeaveRequests: number;
    totalUsers: number;
}

interface PageProps {
    stats: Stats;
    recentReports: Report[];
    categories: Category[];
    popularReports: PopularReport[];
    chartData: ChartData;
    [key: string]: any;
}

export default function Reports() {
    const { stats, recentReports, categories, popularReports, chartData } = usePage<PageProps>().props;
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [timeRange, setTimeRange] = useState('last_30_days');
    // Initialize activeChart from localStorage or default to 'bar'
    const [activeChart, setActiveChart] = useState(() => {
        const savedChart = localStorage.getItem('reports_active_chart');
        return savedChart || 'bar'; // bar, line, pie, or growth
    });
    
    // Save activeChart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('reports_active_chart', activeChart);
    }, [activeChart]);
    
    // Filter reports based on search and category
    const filteredReports = recentReports.filter(report => {
        const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             report.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || report.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    
    // Get unique categories for filter dropdown
    const uniqueCategories = ['All', ...Array.from(new Set(recentReports.map(report => report.category)))];

    // Status badge component
    const StatusBadge = ({ status }: { status: string }) => {
        switch (status) {
            case 'completed':
                return <Badge className="bg-green-100 text-green-800"><CheckCircle className="h-3 w-3 mr-1" /> Completed</Badge>;
            case 'processing':
                return <Badge className="bg-blue-100 text-blue-800"><RefreshCw className="h-3 w-3 mr-1" /> Processing</Badge>;
            case 'failed':
                return <Badge className="bg-red-100 text-red-800"><XCircle className="h-3 w-3 mr-1" /> Failed</Badge>;
            default:
                return <Badge className="bg-gray-100 text-gray-800"><Info className="h-3 w-3 mr-1" /> Pending</Badge>;
        }
    };

    // Calculate percentages for department distribution
    const calculatePercentages = (data: number[]) => {
        const total = data.reduce((sum, value) => sum + value, 0);
        // Calculate percentage for each department, rounded to nearest integer
        return data.map(value => total > 0 ? Math.round((value / total) * 100) : 0);
    };

    // Chart data configurations
    const attendanceTrendData = {
        labels: chartData.attendanceTrend.labels,
        datasets: [
            {
                label: 'Attendance Rate (%)',
                data: chartData.attendanceTrend.data,
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.5)',
                tension: 0.4,
                fill: true
            }
        ]
    };

    // Employee growth trend data
    const employeeGrowthData = {
        labels: chartData.performanceTrend.labels,
        datasets: [
            {
                label: 'Performance Score (%)',
                data: chartData.performanceTrend.data,
                borderColor: 'rgb(34, 197, 94)',
                backgroundColor: 'rgba(34, 197, 94, 0.5)',
                tension: 0.4,
                fill: true
            }
        ]
    };

    // Calculate percentages for department distribution
    const departmentPercentages = calculatePercentages(chartData.departmentDistribution.data);
    
    const departmentDistributionData = {
        labels: chartData.departmentDistribution.labels,
        datasets: [
            {
                label: 'Employees by Department',
                data: chartData.departmentDistribution.data, // Use actual counts for the chart
                backgroundColor: [
                    'rgba(59, 130, 246, 0.8)',      // blue
                    'rgba(34, 197, 94, 0.8)',       // green
                    'rgba(249, 115, 22, 0.8)',      // orange
                    'rgba(168, 85, 247, 0.8)',      // purple
                    'rgba(234, 179, 8, 0.8)',       // yellow
                    'rgba(156, 163, 175, 0.8)',     // gray
                    'rgba(20, 184, 166, 0.8)'       // teal
                ],
                borderColor: [
                    'rgb(59, 130, 246)',      // blue
                    'rgb(34, 197, 94)',       // green
                    'rgb(249, 115, 22)',      // orange
                    'rgb(168, 85, 247)',      // purple
                    'rgb(234, 179, 8)',       // yellow
                    'rgb(156, 163, 175)',     // gray
                    'rgb(20, 184, 166)'       // teal
                ],
                borderWidth: 1
            }
        ]
    };

    const leaveRequestsData = {
        labels: chartData.leaveRequests.labels,
        datasets: [
            {
                label: 'Leave Requests',
                data: chartData.leaveRequests.data,
                backgroundColor: 'rgba(239, 68, 68, 0.8)',
                borderColor: 'rgb(239, 68, 68)',
                borderWidth: 1
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top' as const,
            },
            title: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: function(context: any) {
                        if (context.dataset.label === 'Employees by Department') {
                            // For pie chart, show both count and percentage
                            const index = context.dataIndex;
                            const count = chartData.departmentDistribution.data[index];
                            const percentage = departmentPercentages[index];
                            return `${context.label}: ${count} employees (${percentage}%)`;
                        }
                        return `${context.dataset.label}: ${context.parsed.y}`;
                    }
                }
            }
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Laporan & Analytics - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
                {/* Header */}
                <div className="border-b border-gray-200 bg-white">
                    <div className="px-6 py-6">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                            <div className="mb-4 lg:mb-0">
                                <h1 className="text-3xl font-bold text-gray-900">Analytics & Reporting</h1>
                                <p className="text-gray-600 mt-2">Comprehensive data insights and customizable reports for informed decision-making</p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                                    <input
                                        type="text"
                                        placeholder="Search reports..."
                                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                <select
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                                    value={timeRange}
                                    onChange={(e) => setTimeRange(e.target.value)}
                                >
                                    <option value="last_7_days">Last 7 Days</option>
                                    <option value="last_30_days">Last 30 Days</option>
                                    <option value="last_90_days">Last 90 Days</option>
                                    <option value="year_to_date">Year to Date</option>
                                </select>
                                <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700">
                                    <Download className="mr-2 h-4 w-4" />
                                    Export Data
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6">
                    {/* Key Metrics Overview */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">Key Performance Indicators</h2>
                            <Button variant="outline" size="sm">
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Refresh Data
                            </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-600">Total Reports</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalReports}</p>
                                            <p className="flex items-center text-sm text-green-600 mt-1">
                                                <ArrowUpRight className="mr-1 h-4 w-4" />
                                                +12% from last period
                                            </p>
                                        </div>
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                                            <FileText className="h-6 w-6 text-blue-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-600">Active Dashboards</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.analyticsDashboards}</p>
                                            <p className="flex items-center text-sm text-green-600 mt-1">
                                                <BarChart3 className="mr-1 h-4 w-4" />
                                                5 new this week
                                            </p>
                                        </div>
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                                            <BarChart3 className="h-6 w-6 text-green-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-600">Data Exports</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalExports}</p>
                                            <p className="flex items-center text-sm text-blue-600 mt-1">
                                                <Download className="mr-1 h-4 w-4" />
                                                This month
                                            </p>
                                        </div>
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                                            <Download className="h-6 w-6 text-purple-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-600">Key Insights</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.keyInsights}</p>
                                            <p className="flex items-center text-sm text-orange-600 mt-1">
                                                <TrendingUp className="mr-1 h-4 w-4" />
                                                3 trending now
                                            </p>
                                        </div>
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                                            <TrendingUp className="h-6 w-6 text-orange-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Analytics Dashboard */}
                    <div className="mb-8">
                        <Card className="border border-gray-200 shadow-sm">
                            <CardHeader>
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <CardTitle className="text-xl font-bold text-gray-900">Analytics Dashboard</CardTitle>
                                        <CardDescription>Real-time organizational metrics and trends</CardDescription>
                                    </div>
                                    <div className="flex space-x-2 mt-4 md:mt-0">
                                        <Button 
                                            variant={activeChart === 'line' ? 'default' : 'outline'} 
                                            size="sm"
                                            onClick={() => setActiveChart('line')}
                                        >
                                            <LineChart className="h-4 w-4 mr-2" />
                                            Attendance
                                        </Button>
                                        <Button 
                                            variant={activeChart === 'bar' ? 'default' : 'outline'} 
                                            size="sm"
                                            onClick={() => setActiveChart('bar')}
                                        >
                                            <BarChart className="h-4 w-4 mr-2" />
                                            Leave
                                        </Button>
                                        <Button 
                                            variant={activeChart === 'pie' ? 'default' : 'outline'} 
                                            size="sm"
                                            onClick={() => setActiveChart('pie')}
                                        >
                                            <PieChart className="h-4 w-4 mr-2" />
                                            Departments
                                        </Button>
                                        <Button 
                                            variant={activeChart === 'growth' ? 'default' : 'outline'} 
                                            size="sm"
                                            onClick={() => setActiveChart('growth')}
                                        >
                                            <TrendingUp className="h-4 w-4 mr-2" />
                                            Performance
                                        </Button>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                    {/* Chart Visualization */}
                                    <div className="lg:col-span-2 bg-gray-50 rounded-lg p-4 h-80 flex items-center justify-center border border-gray-200">
                                        {activeChart === 'line' && (
                                            <Line 
                                                data={attendanceTrendData} 
                                                options={chartOptions} 
                                                style={{ width: '100%', height: '100%' }} 
                                            />
                                        )}
                                        {activeChart === 'bar' && (
                                            <Bar 
                                                data={leaveRequestsData} 
                                                options={chartOptions} 
                                                style={{ width: '100%', height: '100%' }} 
                                            />
                                        )}
                                        {activeChart === 'pie' && (
                                            <Pie 
                                                data={departmentDistributionData} 
                                                options={chartOptions} 
                                                style={{ width: '100%', height: '100%' }} 
                                            />
                                        )}
                                        {activeChart === 'growth' && (
                                            <Line 
                                                data={employeeGrowthData} 
                                                options={chartOptions} 
                                                style={{ width: '100%', height: '100%' }} 
                                            />
                                        )}
                                    </div>
                                    
                                    {/* Quick Stats */}
                                    <div className="space-y-4">
                                        <div className="bg-white rounded-lg border border-gray-200 p-4">
                                            <h3 className="font-semibold text-gray-900 mb-3">Organizational Metrics</h3>
                                            <div className="space-y-3">
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-gray-600">Total Employees</span>
                                                    <span className="font-medium">{stats.totalEmployees}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-gray-600">Attendance Rate</span>
                                                    <span className="font-medium">95.3%</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-gray-600">Leave Requests</span>
                                                    <span className="font-medium">{stats.totalLeaveRequests}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-gray-600">Active Users</span>
                                                    <span className="font-medium">{stats.totalUsers}</span>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="bg-white rounded-lg border border-gray-200 p-4">
                                            <h3 className="font-semibold text-gray-900 mb-3">System Health</h3>
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center">
                                                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                                        <span className="text-sm text-gray-600">Reports Generated</span>
                                                    </div>
                                                    <span className="text-sm font-medium">98%</span>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center">
                                                        <AlertCircle className="h-4 w-4 text-yellow-500 mr-2" />
                                                        <span className="text-sm text-gray-600">Processing</span>
                                                    </div>
                                                    <span className="text-sm font-medium">2%</span>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center">
                                                        <XCircle className="h-4 w-4 text-red-500 mr-2" />
                                                        <span className="text-sm text-gray-600">Failed</span>
                                                    </div>
                                                    <span className="text-sm font-medium">0%</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Chart Note */}
                                {activeChart === 'pie' && (
                                    <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                                        <p className="text-sm text-blue-800">
                                            <Info className="inline h-4 w-4 mr-1" />
                                            This chart shows the actual number of employees in each department. 
                                            Hover over each segment to see the count and percentage.
                                        </p>
                                    </div>
                                )}
                                {activeChart === 'growth' && (
                                    <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                                        <p className="text-sm text-green-800">
                                            <Info className="inline h-4 w-4 mr-1" />
                                            This chart shows employee performance scores over the past 12 months. 
                                            Performance scores range from 75% to 95% across all departments.
                                        </p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Reports & Analytics Tools */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Recent Reports */}
                        <div className="lg:col-span-2">
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                        <div>
                                            <CardTitle className="text-xl font-bold text-gray-900">Recent Reports</CardTitle>
                                            <CardDescription>Latest generated reports and analytics</CardDescription>
                                        </div>
                                        <div className="flex space-x-2 mt-4 md:mt-0">
                                            <select
                                                className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                                                value={selectedCategory}
                                                onChange={(e) => setSelectedCategory(e.target.value)}
                                            >
                                                {uniqueCategories.map(category => (
                                                    <option key={category} value={category}>{category}</option>
                                                ))}
                                            </select>
                                            <Button variant="outline" size="sm">
                                                <Filter className="h-4 w-4 mr-2" />
                                                Filter
                                            </Button>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {filteredReports.length > 0 ? (
                                            filteredReports.map((report) => (
                                                <div key={report.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                                                    <div className="flex-1">
                                                        <div className="flex items-center justify-between">
                                                            <h3 className="font-semibold text-gray-900">{report.title}</h3>
                                                            <StatusBadge status={report.status} />
                                                        </div>
                                                        <p className="text-sm text-gray-600 mt-1">{report.description}</p>
                                                        <div className="flex items-center mt-2 text-xs text-gray-500">
                                                            <span className="bg-gray-100 px-2 py-1 rounded mr-3">{report.category}</span>
                                                            <span className="mr-3">Generated: {new Date(report.generated_date).toLocaleDateString()}</span>
                                                            <span className="flex items-center">
                                                                <Eye className="h-3 w-3 mr-1" />
                                                                {report.views} views
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center space-x-2 ml-4">
                                                        <Button variant="outline" size="sm" onClick={() => router.get(`/reports/${report.id}`)}>
                                                            <Eye className="h-4 w-4 mr-1" />
                                                            View
                                                        </Button>
                                                        <Button variant="outline" size="sm" onClick={() => alert(`Downloading ${report.format} report: ${report.title}`)}>
                                                            <Download className="h-4 w-4 mr-1" />
                                                            {report.format}
                                                        </Button>
                                                        <Button variant="outline" size="sm" onClick={() => alert(`Sharing report: ${report.title}`)}>
                                                            <Share2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center py-12 text-gray-500">
                                                <FileText className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                                                <p className="font-medium">No reports found</p>
                                                <p className="text-sm mt-1">Try adjusting your search or filter criteria</p>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Analytics Tools & Popular Reports */}
                        <div className="space-y-6">
                            {/* Analytics Tools */}
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                                        <Activity className="mr-2 h-5 w-5 text-blue-600" />
                                        Analytics Tools
                                    </CardTitle>
                                    <CardDescription>Powerful tools for data analysis and visualization</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-2 gap-3">
                                        <Button variant="outline" className="h-20 flex flex-col items-center justify-center p-3">
                                            <BarChart3 className="h-6 w-6 mb-2 text-blue-600" />
                                            <span className="text-xs font-medium">Bar Charts</span>
                                        </Button>
                                        <Button variant="outline" className="h-20 flex flex-col items-center justify-center p-3">
                                            <LineChart className="h-6 w-6 mb-2 text-green-600" />
                                            <span className="text-xs font-medium">Line Charts</span>
                                        </Button>
                                        <Button variant="outline" className="h-20 flex flex-col items-center justify-center p-3">
                                            <PieChart className="h-6 w-6 mb-2 text-purple-600" />
                                            <span className="text-xs font-medium">Pie Charts</span>
                                        </Button>
                                        <Button variant="outline" className="h-20 flex flex-col items-center justify-center p-3">
                                            <TrendingUp className="h-6 w-6 mb-2 text-orange-600" />
                                            <span className="text-xs font-medium">Trends</span>
                                        </Button>
                                    </div>
                                    
                                    <div className="mt-4 pt-4 border-t border-gray-200">
                                        <h4 className="font-medium text-gray-900 mb-3">Advanced Features</h4>
                                        <ul className="space-y-2 text-sm text-gray-600">
                                            <li className="flex items-center">
                                                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                                Custom dashboards
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                                Real-time data sync
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                                Export to multiple formats
                                            </li>
                                            <li className="flex items-center">
                                                <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                                                Scheduled reports
                                            </li>
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Popular Reports */}
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                                        <Award className="mr-2 h-5 w-5 text-yellow-600" />
                                        Popular Reports
                                    </CardTitle>
                                    <CardDescription>Most viewed reports in the last 30 days</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {popularReports.map((report, index) => (
                                            <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                                                        <span className="text-xs font-bold text-blue-800">#{index + 1}</span>
                                                    </div>
                                                    <div>
                                                        <h4 className="font-medium text-gray-900 text-sm">{report.title}</h4>
                                                        <p className="text-xs text-gray-500">{report.category}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center">
                                                    <Eye className="h-3 w-3 text-gray-400 mr-1" />
                                                    <span className="text-xs font-medium">{report.views}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Report Categories */}
                            <Card className="border border-gray-200 shadow-sm">
                                <CardHeader>
                                    <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                                        <FileText className="mr-2 h-5 w-5 text-indigo-600" />
                                        Report Categories
                                    </CardTitle>
                                    <CardDescription>Organized by department and function</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {categories.map((category, index) => (
                                            <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                                                <div className="flex items-center">
                                                    <div className={`w-3 h-3 rounded-full bg-${category.color}-500 mr-3`}></div>
                                                    <span className="text-sm font-medium text-gray-900">{category.name}</span>
                                                </div>
                                                <span className="text-sm text-gray-500">{category.count}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
