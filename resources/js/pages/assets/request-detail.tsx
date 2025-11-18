import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { ArrowLeft, Calendar, FileText, User, Building2, CheckCircle, XCircle, Clock, Circle } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Asset Requests', href: '/asset-requests' },
    { title: 'Request Details', href: '#' },
];

interface AssetRequest {
    id: number;
    asset: {
        id: number;
        asset_code: string;
        serial_number: string | null;
        type: string;
        model: string;
    } | null;
    asset_type?: string;
    model?: string;
    requester: {
        id: number;
        name: string;
        email: string;
    };
    target_employee?: {
        id: number;
        name: string;
    };
    target_department?: string;
    type: 'transfer' | 'return' | 'request';
    effective_date?: string;
    reason: string;
    status: 'pending' | 'approved' | 'rejected';
    hr_status: 'pending' | 'approved' | 'rejected';
    director_status: 'pending' | 'approved' | 'rejected';
    hr_approver?: {
        id: number;
        name: string;
    };
    director_approver?: {
        id: number;
        name: string;
    };
    hr_approved_at?: string;
    director_approved_at?: string;
    created_at: string;
    updated_at: string;
}

interface PageProps extends Record<string, unknown> {
    request: AssetRequest;
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
            role: string;
        };
    };
}

export default function AssetRequestDetail() {
    const { request, auth } = usePage<PageProps>().props;

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'approved':
                return <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Approved
                </Badge>;
            case 'rejected':
                return <Badge className="bg-red-100 text-red-800 flex items-center gap-1">
                    <XCircle className="h-3 w-3" />
                    Rejected
                </Badge>;
            default:
                return <Badge className="bg-yellow-100 text-yellow-800 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Pending
                </Badge>;
        }
    };

    const getTypeBadge = (type: string) => {
        switch (type) {
            case 'transfer':
                return <Badge className="bg-blue-100 text-blue-800">Transfer</Badge>;
            case 'return':
                return <Badge className="bg-orange-100 text-orange-800">Return</Badge>;
            default:
                return <Badge className="bg-purple-100 text-purple-800">Request</Badge>;
        }
    };

    const canApprove = (stage: 'hr' | 'director') => {
        if (stage === 'hr') {
            return auth.user.role === 'hr';
        }
        return auth.user.role === 'director' || auth.user.role === 'admin';
    };

    const handleApproval = (action: 'approve' | 'reject', stage: 'hr' | 'director') => {
        router.post(`/asset-requests/${request.id}/approve`, {
            action,
            stage,
        }, {
            onSuccess: () => {
                // Reload the current page to get fresh data
                router.reload({ only: ['request'] });
            }
        });
    };

    // Get milestone status for visualization
    const getMilestoneStatus = (stage: 'created' | 'hr' | 'director' | 'completed') => {
        switch (stage) {
            case 'created':
                return 'completed';
            case 'hr':
                return request.hr_status === 'approved' || request.hr_status === 'rejected' ? 'completed' : 
                       request.hr_status === 'pending' ? 'current' : 'pending';
            case 'director':
                return request.director_status === 'approved' || request.director_status === 'rejected' ? 'completed' : 
                       (request.director_status === 'pending' && request.hr_status === 'approved') ? 'current' : 'pending';
            case 'completed':
                return request.status === 'approved' || request.status === 'rejected' ? 'completed' : 'pending';
            default:
                return 'pending';
        }
    };

    // Get milestone icon based on status
    const getMilestoneIcon = (status: string) => {
        switch (status) {
            case 'completed':
                return <CheckCircle className="h-5 w-5 text-green-500" />;
            case 'current':
                return <Circle className="h-5 w-5 text-blue-500 fill-blue-500" />;
            default:
                return <Circle className="h-5 w-5 text-gray-300" />;
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Asset Request Details - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-green-50">
                <div className="mx-auto max-w-7xl px-6 py-8">
                    <div className="mb-6">
                        <Button 
                            variant="outline" 
                            onClick={() => router.visit('/asset-requests')}
                            className="rounded-xl border-gray-300 bg-white text-gray-700 shadow-sm hover:bg-gray-50"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Requests
                        </Button>
                    </div>

                    <div className="mb-8 text-center">
                        <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent">
                            Request Details
                        </h1>
                        <h2 className="mt-2 text-2xl font-semibold text-gray-800">
                            {request.asset ? `Asset ID: ${request.asset.asset_code}` : `New ${request.type} request`}
                        </h2>
                        {request.asset?.serial_number && (
                            <p className="text-lg text-gray-600">
                                Serial Number: {request.asset.serial_number}
                            </p>
                        )}
                        <p className="mt-3 text-gray-600">
                            Detailed information about asset request #{request.id}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {/* Main Request Details */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Request Overview */}
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <FileText className="mr-2 h-5 w-5 text-blue-600" />
                                        Request Overview
                                    </CardTitle>
                                    <CardDescription>Basic information about this asset request</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <span className="block text-sm text-gray-500">Request ID</span>
                                            <span className="font-medium text-gray-800">#{request.id}</span>
                                        </div>
                                        <div>
                                            <span className="block text-sm text-gray-500">Request Type</span>
                                            <div className="flex gap-2">
                                                {getTypeBadge(request.type)}
                                                {getStatusBadge(request.status)}
                                            </div>
                                        </div>
                                        <div>
                                            <span className="block text-sm text-gray-500">Created Date</span>
                                            <span className="font-medium text-gray-800">
                                                {new Date(request.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="block text-sm text-gray-500">Last Updated</span>
                                            <span className="font-medium text-gray-800">
                                                {new Date(request.updated_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="block text-sm text-gray-500">Effective Date</span>
                                            <span className="font-medium text-gray-800">
                                                {request.effective_date ? new Date(request.effective_date).toLocaleDateString() : 'N/A'}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Asset Information */}
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <FileText className="mr-2 h-5 w-5 text-green-600" />
                                        Asset Information
                                    </CardTitle>
                                    <CardDescription>Details about the asset involved in this request</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    {request.asset ? (
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            <div>
                                                <span className="block text-sm text-gray-500">Asset ID</span>
                                                <span className="font-medium text-gray-800">{request.asset.asset_code}</span>
                                            </div>
                                            {request.asset.serial_number && (
                                                <div>
                                                    <span className="block text-sm text-gray-500">Serial Number</span>
                                                    <span className="font-medium text-gray-800">{request.asset.serial_number}</span>
                                                </div>
                                            )}
                                            <div>
                                                <span className="block text-sm text-gray-500">Asset Type</span>
                                                <span className="font-medium text-gray-800">{request.asset.type}</span>
                                            </div>
                                            <div>
                                                <span className="block text-sm text-gray-500">Model</span>
                                                <span className="font-medium text-gray-800">{request.asset.model || 'N/A'}</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            <div>
                                                <span className="block text-sm text-gray-500">Request Type</span>
                                                <span className="font-medium text-gray-800 capitalize">{request.type}</span>
                                            </div>
                                            <div>
                                                <span className="block text-sm text-gray-500">Asset Type</span>
                                                <span className="font-medium text-gray-800">{request.asset_type || 'Not specified'}</span>
                                            </div>
                                            <div>
                                                <span className="block text-sm text-gray-500">Model/Specification</span>
                                                <span className="font-medium text-gray-800">{request.model || 'Not specified'}</span>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Request Details */}
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <User className="mr-2 h-5 w-5 text-purple-600" />
                                        Request Details
                                    </CardTitle>
                                    <CardDescription>Information about the parties involved in this request</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div>
                                            <span className="block text-sm text-gray-500">Requester</span>
                                            <div className="mt-1 flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                                                    <User className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <span className="font-medium text-gray-800">{request.requester.name}</span>
                                                    <span className="block text-sm text-gray-600">{request.requester.email}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {request.type === 'transfer' && (
                                            <div>
                                                <span className="block text-sm text-gray-500">Transfer Target</span>
                                                <div className="mt-1 flex items-center gap-3">
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                                                        <User className="h-5 w-5" />
                                                    </div>
                                                    <div>
                                                        <span className="font-medium text-gray-800">
                                                            {request.target_employee?.name || 'N/A'}
                                                        </span>
                                                        {request.target_department && (
                                                            <span className="block text-sm text-gray-600">
                                                                Department: {request.target_department}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <div>
                                            <span className="block text-sm text-gray-500">Reason</span>
                                            <p className="mt-1 font-medium text-gray-800">{request.reason}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Approval Status and Actions */}
                        <div className="space-y-6">
                            {/* Milestone Progress */}
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <CheckCircle className="mr-2 h-5 w-5 text-blue-600" />
                                        Request Progress
                                    </CardTitle>
                                    <CardDescription>Milestone progress for this request</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {/* Milestone items */}
                                        <div className="flex items-start">
                                            <div className="flex flex-col items-center">
                                                {getMilestoneIcon(getMilestoneStatus('created'))}
                                                <div className={`h-full w-0.5 ${getMilestoneStatus('hr') === 'completed' ? 'bg-green-500' : 'bg-gray-200'} mt-1`}></div>
                                            </div>
                                            <div className="ml-4 pb-4">
                                                <h3 className="font-medium text-gray-800">Request Created</h3>
                                                <p className="text-sm text-gray-600">
                                                    {new Date(request.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start">
                                            <div className="flex flex-col items-center">
                                                {getMilestoneIcon(getMilestoneStatus('hr'))}
                                                <div className={`h-full w-0.5 ${getMilestoneStatus('director') === 'completed' ? 'bg-green-500' : 'bg-gray-200'} mt-1`}></div>
                                            </div>
                                            <div className="ml-4 pb-4">
                                                <h3 className="font-medium text-gray-800">HR Approval</h3>
                                                <p className="text-sm text-gray-600">
                                                    {request.hr_approver ? `Approved by ${request.hr_approver.name}` : 'Pending HR review'}
                                                </p>
                                                {request.hr_approved_at && (
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        {new Date(request.hr_approved_at).toLocaleDateString()}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-start">
                                            <div className="flex flex-col items-center">
                                                {getMilestoneIcon(getMilestoneStatus('director'))}
                                                <div className={`h-full w-0.5 ${getMilestoneStatus('completed') === 'completed' ? 'bg-green-500' : 'bg-gray-200'} mt-1`}></div>
                                            </div>
                                            <div className="ml-4 pb-4">
                                                <h3 className="font-medium text-gray-800">Director Approval</h3>
                                                <p className="text-sm text-gray-600">
                                                    {request.director_approver ? `Approved by ${request.director_approver.name}` : 'Pending director review'}
                                                </p>
                                                {request.director_approved_at && (
                                                    <p className="text-xs text-gray-500 mt-1">
                                                        {new Date(request.director_approved_at).toLocaleDateString()}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex items-start">
                                            <div className="flex flex-col items-center">
                                                {getMilestoneIcon(getMilestoneStatus('completed'))}
                                            </div>
                                            <div className="ml-4">
                                                <h3 className="font-medium text-gray-800">Request Completed</h3>
                                                <p className="text-sm text-gray-600">
                                                    {request.status === 'approved' ? 'Request approved' : request.status === 'rejected' ? 'Request rejected' : 'Pending completion'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Approval Status */}
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <CheckCircle className="mr-2 h-5 w-5 text-blue-600" />
                                        Approval Status
                                    </CardTitle>
                                    <CardDescription>Current approval status for this request</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {/* HR Approval */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <User className="h-4 w-4 text-blue-600" />
                                                <span className="font-medium text-gray-700">HR Approval</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {getStatusBadge(request.hr_status)}
                                            </div>
                                        </div>
                                        {request.hr_approver && (
                                            <div className="ml-6 text-sm text-gray-600">
                                                Approved by: {request.hr_approver.name}
                                            </div>
                                        )}

                                        {/* Director Approval */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Building2 className="h-4 w-4 text-green-600" />
                                                <span className="font-medium text-gray-700">Director Approval</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {getStatusBadge(request.director_status)}
                                            </div>
                                        </div>
                                        {request.director_approver && (
                                            <div className="ml-6 text-sm text-gray-600">
                                                Approved by: {request.director_approver.name}
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Approval Actions */}
                            {(request.status === 'pending' || (request.hr_status === 'approved' && request.director_status === 'pending')) && (
                                <Card className="border border-gray-200 bg-white shadow-sm">
                                    <CardHeader>
                                        <CardTitle className="flex items-center text-lg">
                                            <CheckCircle className="mr-2 h-5 w-5 text-green-600" />
                                            Approval Actions
                                        </CardTitle>
                                        <CardDescription>Approve or reject this request</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            {canApprove('hr') && request.hr_status === 'pending' && (
                                                <div className="space-y-2">
                                                    <p className="text-sm text-gray-600">HR Approval Required</p>
                                                    <div className="flex gap-2">
                                                        <Button 
                                                            onClick={() => handleApproval('approve', 'hr')}
                                                            className="flex-1 rounded-xl bg-green-600 text-white hover:bg-green-700"
                                                        >
                                                            Approve
                                                        </Button>
                                                        <Button 
                                                            onClick={() => handleApproval('reject', 'hr')}
                                                            variant="destructive"
                                                            className="flex-1 rounded-xl"
                                                        >
                                                            Reject
                                                        </Button>
                                                    </div>
                                                </div>
                                            )}

                                            {canApprove('director') && request.hr_status === 'approved' && request.director_status === 'pending' && (
                                                <div className="space-y-2">
                                                    <p className="text-sm text-gray-600">Director Approval Required</p>
                                                    <div className="flex gap-2">
                                                        <Button 
                                                            onClick={() => handleApproval('approve', 'director')}
                                                            className="flex-1 rounded-xl bg-green-600 text-white hover:bg-green-700"
                                                        >
                                                            Approve
                                                        </Button>
                                                        <Button 
                                                            onClick={() => handleApproval('reject', 'director')}
                                                            variant="destructive"
                                                            className="flex-1 rounded-xl"
                                                        >
                                                            Reject
                                                        </Button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Request Timeline */}
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center text-lg">
                                        <Calendar className="mr-2 h-5 w-5 text-purple-600" />
                                        Request Timeline
                                    </CardTitle>
                                    <CardDescription>Key dates for this request</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        <div className="flex justify-between">
                                            <span className="text-sm text-gray-600">Created</span>
                                            <span className="text-sm font-medium text-gray-800">
                                                {new Date(request.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        {request.hr_approved_at && (
                                            <div className="flex justify-between">
                                                <span className="text-sm text-gray-600">HR Approved</span>
                                                <span className="text-sm font-medium text-gray-800">
                                                    {new Date(request.hr_approved_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                        )}
                                        {request.director_approved_at && (
                                            <div className="flex justify-between">
                                                <span className="text-sm text-gray-600">Director Approved</span>
                                                <span className="text-sm font-medium text-gray-800">
                                                    {new Date(request.director_approved_at).toLocaleDateString()}
                                                </span>
                                            </div>
                                        )}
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