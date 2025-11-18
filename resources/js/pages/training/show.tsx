import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
    Calendar, 
    Clock, 
    MapPin, 
    Users, 
    DollarSign, 
    BookOpen, 
    User, 
    TrendingUp,
    ArrowLeft,
    CheckCircle,
    ClockIcon,
    XCircle
} from 'lucide-react';

interface TrainingProgram {
    id: number;
    title: string;
    description: string;
    type: string;
    provider: string;
    start_date: string;
    end_date: string;
    location: string;
    capacity: number;
    cost_per_participant: number;
    status: string;
    created_at: string;
    updated_at: string;
    enrollments: Array<{
        id: number;
        user: {
            id: number;
            name: string;
            email: string;
            employee: {
                id: number;
                name: string;
                position: string;
                department: string;
            } | null;
        };
        status: string;
        enrollment_date: string;
        progress_percentage: number;
        final_score: number | null;
    }>;
}

interface Props {
    trainingProgram: TrainingProgram;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Training & Development', href: '/training' },
    { title: 'Program Details', href: '#' },
];

export default function ShowTraining({ trainingProgram }: Props) {
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'completed':
                return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
            case 'ongoing':
                return <Badge className="bg-blue-100 text-blue-800">Ongoing</Badge>;
            case 'upcoming':
                return <Badge className="bg-yellow-100 text-yellow-800">Upcoming</Badge>;
            default:
                return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
        }
    };

    const getEnrollmentStatusBadge = (status: string) => {
        switch (status) {
            case 'completed':
                return <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Completed
                </Badge>;
            case 'in_progress':
                return <Badge className="bg-blue-100 text-blue-800 flex items-center gap-1">
                    <ClockIcon className="h-3 w-3" />
                    In Progress
                </Badge>;
            case 'enrolled':
                return <Badge className="bg-yellow-100 text-yellow-800 flex items-center gap-1">
                    <ClockIcon className="h-3 w-3" />
                    Enrolled
                </Badge>;
            default:
                return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
    };

    const calculateDuration = (start: string, end: string) => {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Training Program - ${trainingProgram.title}`} />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{trainingProgram.title}</h1>
                            <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">{trainingProgram.description}</p>
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <Link
                                href="/training"
                                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700"
                            >
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Back to Programs
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Program Details Card */}
                        <Card className="overflow-hidden">
                            <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-gray-800 dark:to-gray-800">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
                                            <BookOpen className="h-5 w-5" />
                                            Program Details
                                        </CardTitle>
                                        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                                            Training program information
                                        </p>
                                    </div>
                                    <div className="mt-4 sm:mt-0">
                                        {getStatusBadge(trainingProgram.status)}
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 p-3 bg-blue-100 rounded-lg dark:bg-blue-900/20">
                                            <User className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div className="ml-4">
                                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Provider</dt>
                                            <dd className="mt-1 text-sm text-gray-900 dark:text-white">{trainingProgram.provider}</dd>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 p-3 bg-green-100 rounded-lg dark:bg-green-900/20">
                                            <BookOpen className="h-5 w-5 text-green-600 dark:text-green-400" />
                                        </div>
                                        <div className="ml-4">
                                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Type</dt>
                                            <dd className="mt-1 text-sm text-gray-900 dark:text-white capitalize">{trainingProgram.type}</dd>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 p-3 bg-purple-100 rounded-lg dark:bg-purple-900/20">
                                            <Calendar className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                        </div>
                                        <div className="ml-4">
                                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Dates</dt>
                                            <dd className="mt-1 text-sm text-gray-900 dark:text-white">
                                                {formatDate(trainingProgram.start_date)} - {formatDate(trainingProgram.end_date)}
                                            </dd>
                                            <dd className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                {calculateDuration(trainingProgram.start_date, trainingProgram.end_date)} days
                                            </dd>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 p-3 bg-yellow-100 rounded-lg dark:bg-yellow-900/20">
                                            <MapPin className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                                        </div>
                                        <div className="ml-4">
                                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Location</dt>
                                            <dd className="mt-1 text-sm text-gray-900 dark:text-white">{trainingProgram.location}</dd>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 p-3 bg-indigo-100 rounded-lg dark:bg-indigo-900/20">
                                            <Users className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                                        </div>
                                        <div className="ml-4">
                                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Capacity</dt>
                                            <dd className="mt-1 text-sm text-gray-900 dark:text-white">
                                                {trainingProgram.enrollments.length} / {trainingProgram.capacity} enrolled
                                            </dd>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0 p-3 bg-red-100 rounded-lg dark:bg-red-900/20">
                                            <DollarSign className="h-5 w-5 text-red-600 dark:text-red-400" />
                                        </div>
                                        <div className="ml-4">
                                            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Cost per Participant</dt>
                                            <dd className="mt-1 text-sm text-gray-900 dark:text-white">
                                                {formatCurrency(trainingProgram.cost_per_participant)}
                                            </dd>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Enrollments */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Users className="h-5 w-5" />
                                    Enrolled Participants
                                </CardTitle>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    List of employees enrolled in this training program
                                </p>
                            </CardHeader>
                            <CardContent>
                                {trainingProgram.enrollments.length > 0 ? (
                                    <div className="space-y-4">
                                        {trainingProgram.enrollments.map((enrollment) => (
                                            <div key={enrollment.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                                                <div className="flex items-center">
                                                    <Avatar>
                                                        <AvatarFallback className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                                            {enrollment.user.employee?.name.charAt(0) || enrollment.user.name.charAt(0)}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <div className="ml-4">
                                                        <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                                                            {enrollment.user.employee?.name || enrollment.user.name}
                                                        </h4>
                                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                                            {enrollment.user.employee?.position || 'Employee'} • {enrollment.user.employee?.department || 'N/A'}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    {enrollment.final_score && (
                                                        <div className="text-sm">
                                                            <span className="font-medium text-gray-900 dark:text-white">
                                                                Score: {enrollment.final_score}
                                                            </span>
                                                        </div>
                                                    )}
                                                    <div className="text-sm">
                                                        {getEnrollmentStatusBadge(enrollment.status)}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8">
                                        <Users className="mx-auto h-12 w-12 text-gray-400" />
                                        <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No enrollments</h3>
                                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                            No employees have enrolled in this training program yet.
                                        </p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Stats */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <TrendingUp className="h-5 w-5" />
                                    Program Statistics
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Enrollments</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{trainingProgram.enrollments.length}</span>
                                </div>
                                
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Completion Rate</span>
                                    <span className="font-medium text-gray-900 dark:text-white">
                                        {trainingProgram.enrollments.length > 0 
                                            ? Math.round((trainingProgram.enrollments.filter(e => e.status === 'completed').length / trainingProgram.enrollments.length) * 100) 
                                            : 0}%
                                    </span>
                                </div>
                                
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">Available Spots</span>
                                    <span className="font-medium text-gray-900 dark:text-white">
                                        {trainingProgram.capacity - trainingProgram.enrollments.length}
                                    </span>
                                </div>
                                
                                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Total Cost</span>
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            {formatCurrency(trainingProgram.cost_per_participant * trainingProgram.enrollments.length)}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Actions */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Clock className="h-5 w-5" />
                                    Actions
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Button className="w-full" variant="outline">
                                    Edit Program
                                </Button>
                                <Button className="w-full" variant="outline">
                                    View Reports
                                </Button>
                                <Button className="w-full" variant="outline">
                                    Send Reminder
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}