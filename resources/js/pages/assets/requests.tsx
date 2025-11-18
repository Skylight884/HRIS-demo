import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogClose, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowRight, Calendar, FileText, Plus, Search, User, Building2, CheckCircle, XCircle, Clock, Tablet } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Asset Requests', href: '/asset-requests' },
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
    requests: {
        data: AssetRequest[];
        links: any[];
        meta: any;
    };
    filters: {
        status: string;
        type: string;
    };
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
            role: string;
        };
    };
}

export default function AssetRequests() {
    const { requests, filters, auth } = usePage<PageProps>().props;
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState(filters.status);
    const [filterType, setFilterType] = useState(filters.type);

    const handleFilter = () => {
        router.get('/asset-requests', {
            status: filterStatus,
            type: filterType,
        });
    };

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

    const handleApproval = (requestId: number, action: 'approve' | 'reject', stage: 'hr' | 'director') => {
        router.post(`/asset-requests/${requestId}/approve`, {
            action,
            stage,
        }, {
            onSuccess: () => {
                // Reload the current page to get fresh data
                router.reload({ only: ['requests'] });
            }
        });
    };

    // Get the next approval stage for a request
    const getNextApprovalStage = (request: AssetRequest) => {
        if (request.hr_status === 'pending') {
            return 'hr';
        }
        if (request.hr_status === 'approved' && request.director_status === 'pending') {
            return 'director';
        }
        return null;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Asset Requests - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-green-50">
                <div className="mx-auto max-w-7xl px-6 py-8">
                    <div className="mb-8 text-center">
                        <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent">
                            Asset Requests
                        </h1>
                        <h2 className="mt-2 text-2xl font-semibold text-gray-800">Request Management</h2>
                        <p className="mt-3 text-gray-600">Track and manage all asset requests in the system</p>
                    </div>

                    {/* Request Asset Button */}
                    <div className="mb-6 flex justify-end">
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button className="rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2 text-white shadow-lg hover:shadow-xl">
                                    <Plus className="mr-2 h-4 w-4" />
                                    Request Asset
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                                <div className="relative overflow-hidden rounded-t-xl bg-gradient-to-r from-blue-600 to-green-600 p-6 text-center text-white">
                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                                        <Plus className="h-8 w-8 text-white" />
                                    </div>
                                    <h2 className="text-2xl font-bold">Request New Asset</h2>
                                    <p className="mt-2 text-blue-100">Submit a request for a new asset</p>
                                </div>

                                <div className="p-6">
                                    <form
                                        className="space-y-6"
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                            const form = e.target as HTMLFormElement;
                                            const fd = new FormData(form);
                                            router.post('/asset-requests', fd, { 
                                                preserveScroll: true,
                                                onSuccess: () => {
                                                    // Reset form and close dialog
                                                    form.reset();
                                                    // Close the dialog by clicking the cancel button
                                                    const cancelBtn = form.querySelector('[data-cancel-button]');
                                                    if (cancelBtn) {
                                                        (cancelBtn as HTMLButtonElement).click();
                                                    }
                                                }
                                            });
                                        }}
                                    >
                                        <input type="hidden" name="type" value="request" />

                                        <div>
                                            <div className="mb-2 flex items-center gap-2">
                                                <FileText className="h-4 w-4 text-blue-600" />
                                                <Label className="font-medium text-gray-700">Asset Type</Label>
                                            </div>
                                            <Select name="asset_type" required>
                                                <SelectTrigger className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500">
                                                    <SelectValue placeholder="Select asset type" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="laptop">Laptop</SelectItem>
                                                    <SelectItem value="desktop">Desktop</SelectItem>
                                                    <SelectItem value="monitor">Monitor</SelectItem>
                                                    <SelectItem value="phone">Phone</SelectItem>
                                                    <SelectItem value="tablet">Tablet</SelectItem>
                                                    <SelectItem value="printer">Printer</SelectItem>
                                                    <SelectItem value="other">Other</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div>
                                            <div className="mb-2 flex items-center gap-2">
                                                <FileText className="h-4 w-4 text-blue-600" />
                                                <Label className="font-medium text-gray-700">Model/Specification</Label>
                                            </div>
                                            <Input
                                                type="text"
                                                name="model"
                                                placeholder="e.g., MacBook Pro 16-inch, Dell XPS 13, etc."
                                                className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500"
                                            />
                                        </div>

                                        <div>
                                            <div className="mb-2 flex items-center gap-2">
                                                <Calendar className="h-4 w-4 text-blue-600" />
                                                <Label className="font-medium text-gray-700">Required Date</Label>
                                            </div>
                                            <Input
                                                type="date"
                                                name="effective_date"
                                                className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500"
                                            />
                                        </div>

                                        <div>
                                            <div className="mb-2 flex items-center gap-2">
                                                <FileText className="h-4 w-4 text-blue-600" />
                                                <Label className="font-medium text-gray-700">Reason for Request</Label>
                                            </div>
                                            <textarea
                                                name="reason"
                                                className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm shadow-sm outline-none focus:border-blue-500"
                                                rows={4}
                                                placeholder="Please explain why you need this asset..."
                                                required
                                            />
                                        </div>

                                        <div className="flex gap-3 pt-4">
                                            <DialogClose asChild>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    className="flex-1 rounded-xl border-gray-300 bg-white text-gray-700 shadow-sm hover:bg-gray-50"
                                                    data-cancel-button
                                                >
                                                    Cancel
                                                </Button>
                                            </DialogClose>
                                            <Button
                                                type="submit"
                                                className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 text-white shadow-lg transition-all duration-200 hover:shadow-xl"
                                            >
                                                <Plus className="mr-2 h-5 w-5" />
                                                Submit Request
                                            </Button>
                                        </div>
                                    </form>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>

                    {/* Filters */}
                    <Card className="mb-8 border border-gray-200 bg-white shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center text-lg">
                                <Search className="mr-2 h-5 w-5 text-blue-600" />
                                Filter Requests
                            </CardTitle>
                            <CardDescription>Search and filter asset requests by various criteria</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">Status</label>
                                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                                        <SelectTrigger className="h-11 rounded-xl border-gray-200 bg-white shadow-sm">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Status</SelectItem>
                                            <SelectItem value="pending">Pending</SelectItem>
                                            <SelectItem value="approved">Approved</SelectItem>
                                            <SelectItem value="rejected">Rejected</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">Type</label>
                                    <Select value={filterType} onValueChange={setFilterType}>
                                        <SelectTrigger className="h-11 rounded-xl border-gray-200 bg-white shadow-sm">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">All Types</SelectItem>
                                            <SelectItem value="transfer">Transfer</SelectItem>
                                            <SelectItem value="return">Return</SelectItem>
                                            <SelectItem value="request">Request</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                
                                <div className="flex items-end">
                                    <Button 
                                        onClick={handleFilter}
                                        className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2.5 text-white shadow-lg hover:shadow-xl"
                                    >
                                        Apply Filters
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Requests List */}
                    <div className="space-y-6">
                        {requests.data.length > 0 ? (
                            requests.data.map((request) => (
                                <Card key={request.id} className="overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                                    <CardContent className="p-6">
                                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                            <div className="flex-1">
                                                <div className="flex flex-col gap-2 md:flex-row md:items-center">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                                                            <FileText className="h-6 w-6" />
                                                        </div>
                                                        <div>
                                                            <h3 className="font-semibold text-gray-800">
                                                                {request.asset ? `Asset ID: ${request.asset.asset_code}` : `New ${request.type} request`}
                                                            </h3>
                                                            {request.asset?.serial_number && (
                                                                <p className="text-sm text-gray-600">
                                                                    Serial Number: {request.asset.serial_number}
                                                                </p>
                                                            )}
                                                            <p className="text-sm text-gray-600">
                                                                Requested by {request.requester.name}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="flex flex-wrap gap-2">
                                                        {getTypeBadge(request.type)}
                                                        {getStatusBadge(request.status)}
                                                        <Badge className="bg-gray-100 text-gray-800">
                                                            {new Date(request.created_at).toLocaleDateString()}
                                                        </Badge>
                                                    </div>
                                                </div>
                                                
                                                <div className="mt-4 grid grid-cols-1 gap-3 text-sm md:grid-cols-3">
                                                    <div>
                                                        <span className="block text-gray-500">Request Type</span>
                                                        <span className="font-medium text-gray-800 capitalize">{request.type}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-gray-500">Requester</span>
                                                        <span className="font-medium text-gray-800">{request.requester.name}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-gray-500">Target</span>
                                                        <span className="font-medium text-gray-800">
                                                            {request.target_employee?.name || request.target_department || 'N/A'}
                                                        </span>
                                                    </div>
                                                </div>
                                                
                                                <div className="mt-3">
                                                    <span className="block text-gray-500">Reason</span>
                                                    <p className="font-medium text-gray-800">{request.reason}</p>
                                                        {request.asset?.model && (
                                                            <p className="text-sm text-gray-600 mt-1">
                                                                Model: {request.asset.model}
                                                            </p>
                                                        )}
                                                </div>
                                            </div>
                                            
                                            <div className="flex flex-col gap-3">
                                                <Button asChild variant="outline" className="rounded-xl">
                                                    <Link href={`/asset-requests/${request.id}`}>
                                                        View Details
                                                    </Link>
                                                </Button>
                                                
                                                {/* Approval Controls */}
                                                {(request.status === 'pending' || (request.hr_status === 'approved' && request.director_status === 'pending')) && (
                                                    <div className="flex flex-col gap-2">
                                                        {canApprove('hr') && request.hr_status === 'pending' && (
                                                            <div className="flex gap-2">
                                                                <Button 
                                                                    onClick={() => handleApproval(request.id, 'approve', 'hr')}
                                                                    className="flex-1 rounded-xl bg-green-600 text-white hover:bg-green-700"
                                                                >
                                                                    HR Approve
                                                                </Button>
                                                                <Button 
                                                                    onClick={() => handleApproval(request.id, 'reject', 'hr')}
                                                                    variant="destructive"
                                                                    className="flex-1 rounded-xl"
                                                                >
                                                                    Reject
                                                                </Button>
                                                            </div>
                                                        )}
                                                        
                                                        {canApprove('director') && request.hr_status === 'approved' && request.director_status === 'pending' && (
                                                            <div className="flex gap-2">
                                                                <Button 
                                                                    onClick={() => handleApproval(request.id, 'approve', 'director')}
                                                                    className="flex-1 rounded-xl bg-green-600 text-white hover:bg-green-700"
                                                                >
                                                                    Director Approve
                                                                </Button>
                                                                <Button 
                                                                    onClick={() => handleApproval(request.id, 'reject', 'director')}
                                                                    variant="destructive"
                                                                    className="flex-1 rounded-xl"
                                                                >
                                                                    Reject
                                                                </Button>
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        
                                        {/* Approval Status */}
                                        <div className="mt-4 flex flex-wrap gap-4 border-t border-gray-200 pt-4">
                                            <div className="flex items-center gap-2">
                                                <User className="h-4 w-4 text-blue-600" />
                                                <span className="text-sm font-medium text-gray-700">HR Approval:</span>
                                                {getStatusBadge(request.hr_status)}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Building2 className="h-4 w-4 text-green-600" />
                                                <span className="text-sm font-medium text-gray-700">Director Approval:</span>
                                                {getStatusBadge(request.director_status)}
                                            </div>
                                            {getNextApprovalStage(request) && (
                                                <div className="flex items-center gap-2">
                                                    <Clock className="h-4 w-4 text-yellow-600" />
                                                    <span className="text-sm font-medium text-gray-700">
                                                        Next: {getNextApprovalStage(request) === 'hr' ? 'HR Approval' : 'Director Approval'}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        ) : (
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardContent className="py-12 text-center">
                                    <FileText className="mx-auto h-12 w-12 text-gray-400" />
                                    <h3 className="mt-4 text-lg font-medium text-gray-900">No requests found</h3>
                                    <p className="mt-2 text-gray-500">
                                        No asset requests match your current filters.
                                    </p>
                                    <div className="mt-6">
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button className="rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2 text-white shadow-lg hover:shadow-xl">
                                                    <Plus className="mr-2 h-4 w-4" />
                                                    Request an Asset
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent className="max-w-2xl">
                                                <div className="relative overflow-hidden rounded-t-xl bg-gradient-to-r from-blue-600 to-green-600 p-6 text-center text-white">
                                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                                                        <Plus className="h-8 w-8 text-white" />
                                                    </div>
                                                    <h2 className="text-2xl font-bold">Request New Asset</h2>
                                                    <p className="mt-2 text-blue-100">Submit a request for a new asset</p>
                                                </div>

                                                <div className="p-6">
                                                    <form
                                                        className="space-y-6"
                                                        onSubmit={(e) => {
                                                            e.preventDefault();
                                                            const form = e.target as HTMLFormElement;
                                                            const fd = new FormData(form);
                                                            router.post('/asset-requests', fd, { 
                                                                preserveScroll: true,
                                                                onSuccess: () => {
                                                                    // Reset form and close dialog
                                                                    form.reset();
                                                                    // Close the dialog by clicking the cancel button
                                                                    const cancelBtn = form.querySelector('[data-cancel-button]');
                                                                    if (cancelBtn) {
                                                                        (cancelBtn as HTMLButtonElement).click();
                                                                    }
                                                                }
                                                            });
                                                        }}
                                                    >
                                                        <input type="hidden" name="type" value="request" />

                                                        <div>
                                                            <div className="mb-2 flex items-center gap-2">
                                                                <FileText className="h-4 w-4 text-blue-600" />
                                                                <Label className="font-medium text-gray-700">Asset Type</Label>
                                                            </div>
                                                            <Select name="asset_type" required>
                                                                <SelectTrigger className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500">
                                                                    <SelectValue placeholder="Select asset type" />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    <SelectItem value="laptop">Laptop</SelectItem>
                                                                    <SelectItem value="desktop">Desktop</SelectItem>
                                                                    <SelectItem value="monitor">Monitor</SelectItem>
                                                                    <SelectItem value="phone">Phone</SelectItem>
                                                                    <SelectItem value="tablet">Tablet</SelectItem>
                                                                    <SelectItem value="printer">Printer</SelectItem>
                                                                    <SelectItem value="other">Other</SelectItem>
                                                                </SelectContent>
                                                            </Select>
                                                        </div>

                                                        <div>
                                                            <div className="mb-2 flex items-center gap-2">
                                                                <FileText className="h-4 w-4 text-blue-600" />
                                                                <Label className="font-medium text-gray-700">Model/Specification</Label>
                                                            </div>
                                                            <Input
                                                                type="text"
                                                                name="model"
                                                                placeholder="e.g., MacBook Pro 16-inch, Dell XPS 13, etc."
                                                                className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500"
                                                            />
                                                        </div>

                                                        <div>
                                                            <div className="mb-2 flex items-center gap-2">
                                                                <Calendar className="h-4 w-4 text-blue-600" />
                                                                <Label className="font-medium text-gray-700">Required Date</Label>
                                                            </div>
                                                            <Input
                                                                type="date"
                                                                name="effective_date"
                                                                className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500"
                                                            />
                                                        </div>

                                                        <div>
                                                            <div className="mb-2 flex items-center gap-2">
                                                                <FileText className="h-4 w-4 text-blue-600" />
                                                                <Label className="font-medium text-gray-700">Reason for Request</Label>
                                                            </div>
                                                            <textarea
                                                                name="reason"
                                                                className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm shadow-sm outline-none focus:border-blue-500"
                                                                rows={4}
                                                                placeholder="Please explain why you need this asset..."
                                                                required
                                                            />
                                                        </div>

                                                        <div className="pt-4">
                                                            <Button
                                                                type="submit"
                                                                className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-green-600 px-6 py-3 text-white shadow-lg transition-all duration-200 hover:shadow-xl"
                                                            >
                                                                <Plus className="mr-2 h-5 w-5" />
                                                                Submit Request
                                                            </Button>
                                                        </div>
                                                    </form>
                                                </div>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}