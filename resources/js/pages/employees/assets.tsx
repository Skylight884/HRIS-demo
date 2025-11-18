import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogClose, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ArrowRight, Building2, Calendar, FileText, Plus, Search, Tablet, User } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Data Karyawan', href: '/employees' },
    { title: 'Assets', href: '/employees/assets' },
];

interface Asset {
    id: number;
    asset_code: string;
    serial_number: string | null;
    type: string;
    model: string;
    employee?: {
        id: number;
        name: string;
        email: string;
    };
    department?: string;
    status: string;
    created_at: string;
}

interface Employee {
    id: number;
    name: string;
    email: string;
    employee_id: string;
    department: string;
    position: string;
    join_date: string;
    employment_status: string;
    is_active: boolean;
}

interface PageProps extends Record<string, unknown> {
    assets: {
        data: Asset[];
        links?: any[];
    };
    employees: Employee[];
    departments: string[];
    isApprover: boolean;
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
        };
    };
}

export default function EmployeeAssets() {
    const { props } = usePage<PageProps>();
    const { assets, employees, departments, isApprover, auth } = props;

    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const filteredAssets =
        assets?.data?.filter((item) => {
            const matchesSearch =
                item.asset_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (item.employee?.name?.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
            return matchesSearch && matchesStatus;
        }) ?? [];

    // Filter assets assigned to the current user
    const myAssets = assets?.data?.filter((item) => item.employee?.email === auth.user.email) ?? [];

    // Get available assets (not assigned)
    const availableAssets = assets?.data?.filter((item) => item.status === 'available') ?? [];

    // Get status badge class
    const getStatusBadgeClass = (status: string) => {
        switch (status) {
            case 'assigned':
                return 'bg-green-100 text-green-800';
            case 'available':
                return 'bg-blue-100 text-blue-800';
            case 'maintenance':
                return 'bg-yellow-100 text-yellow-800';
            case 'transfer_pending':
                return 'bg-purple-100 text-purple-800';
            case 'return_pending':
                return 'bg-orange-100 text-orange-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Employee Assets - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-green-50">
                <div className="mx-auto max-w-7xl px-6 py-8">
                    <div className="mb-8 text-center">
                        <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent">
                            Employee Asset
                        </h1>
                        <h2 className="mt-2 text-2xl font-semibold text-gray-800">Asset Registry</h2>
                        <p className="mt-3 text-gray-600">Manage and track company assets assigned to employees</p>
                    </div>

                    <div className="space-y-8">
                        {/* Search and Filters */}
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div className="relative max-w-md flex-1">
                                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <Input
                                    type="text"
                                    placeholder="Search assets, employees..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="rounded-xl border-gray-200 bg-white pl-10 shadow-sm focus:border-blue-500"
                                />
                            </div>
                            <div className="flex gap-2">
                                <Select value={filterStatus} onValueChange={setFilterStatus}>
                                    <SelectTrigger className="w-40 rounded-xl border-gray-200 bg-white shadow-sm">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Status</SelectItem>
                                        <SelectItem value="assigned">Assigned</SelectItem>
                                        <SelectItem value="available">Available</SelectItem>
                                        <SelectItem value="maintenance">Maintenance</SelectItem>
                                        <SelectItem value="transfer_pending">Transfer Pending</SelectItem>
                                        <SelectItem value="return_pending">Return Pending</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* My Assets Section */}
                        <div>
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-xl font-semibold text-gray-800">My Assets</h3>
                            </div>
                            {myAssets.length > 0 ? (
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {myAssets.map((item) => (
                                        <Card
                                            key={item.id}
                                            className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                                        >
                                            <CardContent className="p-6">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                                                            <Tablet className="h-6 w-6" />
                                                        </div>
                                                        <div>
                                                            <h4 className="font-semibold text-gray-800">{item.asset_code}</h4>
                                                            {item.serial_number && (
                                                                <p className="text-sm text-gray-600">SN: {item.serial_number}</p>
                                                            )}
                                                            <p className="text-sm text-gray-600">{item.type}</p>
                                                        </div>
                                                    </div>
                                                    <Badge className={getStatusBadgeClass(item.status)}>
                                                        {item.status.replace('_', ' ')}
                                                    </Badge>
                                                </div>

                                                <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-600">
                                                    <div>
                                                        <span className="block text-gray-500">Model</span>
                                                        <span className="font-medium text-gray-800">{item.model ?? '-'}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-gray-500">Assigned Date</span>
                                                        <span className="font-medium text-gray-800">
                                                            {new Date(item.created_at).toLocaleDateString() ?? '-'}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="mt-4 flex gap-2">
                                                    {!isApprover && (
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button className="flex-1 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-sm hover:shadow-md">
                                                                    Transfer
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent className="max-w-2xl">
                                                                <div className="relative overflow-hidden rounded-t-xl bg-gradient-to-r from-blue-600 to-green-600 p-6 text-center text-white">
                                                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                                                                        <ArrowRight className="h-8 w-8 text-white" />
                                                                    </div>
                                                                    <h2 className="text-2xl font-bold">Transfer Asset</h2>
                                                                    <p className="mt-2 text-blue-100">Transfer {item.asset_code} to another employee</p>
                                                                </div>

                                                                <div className="p-6">
                                                                    {/* Asset Information Card */}
                                                                    <div className="mb-6 rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-blue-50 p-4">
                                                                        <div className="flex items-center gap-3">
                                                                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500 text-white">
                                                                                <Tablet className="h-5 w-5" />
                                                                            </div>
                                                                            <div className="flex-1">
                                                                                <div className="font-semibold text-gray-800">Asset ID: {item.asset_code}</div>
                                                                                {item.serial_number && (
                                                                                    <div className="text-sm text-gray-600">Serial Number: {item.serial_number}</div>
                                                                                )}
                                                                                <div className="text-sm text-gray-600">Type: {item.type}</div>
                                                                            </div>
                                                                            <div className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                                                                                Current Owner: {item.employee?.name ?? 'Unassigned'}
                                                                            </div>
                                                                        </div>
                                                                    </div>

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
                                                                        <input type="hidden" name="asset_id" value={item.id} />
                                                                        <input type="hidden" name="type" value="transfer" />

                                                                        <div className="grid gap-6 md:grid-cols-2">
                                                                            <div>
                                                                                <div className="mb-2 flex items-center gap-2">
                                                                                    <User className="h-4 w-4 text-blue-600" />
                                                                                    <Label className="font-medium text-gray-700">To Employee</Label>
                                                                                </div>
                                                                                <Select name="target_employee_id">
                                                                                    <SelectTrigger className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500">
                                                                                        <SelectValue placeholder="Select employee" />
                                                                                    </SelectTrigger>
                                                                                    <SelectContent>
                                                                                        {employees
                                                                                            .filter((emp) => emp.id !== item.employee?.id)
                                                                                            .map((emp) => (
                                                                                                <SelectItem key={emp.id} value={String(emp.id)}>
                                                                                                    {emp.name} ({emp.department})
                                                                                                </SelectItem>
                                                                                            ))}
                                                                                    </SelectContent>
                                                                                </Select>
                                                                            </div>

                                                                            <div>
                                                                                <div className="mb-2 flex items-center gap-2">
                                                                                    <Building2 className="h-4 w-4 text-blue-600" />
                                                                                    <Label className="font-medium text-gray-700">To Department</Label>
                                                                                </div>
                                                                                <Select name="target_department">
                                                                                    <SelectTrigger className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500">
                                                                                        <SelectValue placeholder="Select department" />
                                                                                    </SelectTrigger>
                                                                                    <SelectContent>
                                                                                        {departments.map((dept) => (
                                                                                            <SelectItem key={dept} value={dept}>
                                                                                                {dept}
                                                                                            </SelectItem>
                                                                                        ))}
                                                                                    </SelectContent>
                                                                                </Select>
                                                                            </div>
                                                                        </div>

                                                                        <div>
                                                                            <div className="mb-2 flex items-center gap-2">
                                                                                <Calendar className="h-4 w-4 text-blue-600" />
                                                                                <Label className="font-medium text-gray-700">Transfer Date</Label>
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
                                                                                <Label className="font-medium text-gray-700">Reason</Label>
                                                                            </div>
                                                                            <textarea
                                                                                name="reason"
                                                                                className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm shadow-sm outline-none focus:border-blue-500"
                                                                                rows={3}
                                                                                placeholder="Reason for transfer..."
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
                                                                                <ArrowRight className="mr-2 h-5 w-5" />
                                                                                Submit Transfer Request
                                                                            </Button>
                                                                        </div>
                                                                    </form>
                                                                </div>
                                                            </DialogContent>
                                                        </Dialog>
                                                    )}
                                                    {!isApprover && (
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button
                                                                    variant="outline"
                                                                    className="flex-1 rounded-xl border-gray-300 bg-white text-gray-700 shadow-sm hover:bg-gray-50"
                                                                >
                                                                    Return
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent className="max-w-2xl">
                                                                <div className="relative overflow-hidden rounded-t-xl bg-gradient-to-r from-orange-500 to-red-500 p-6 text-center text-white">
                                                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                                                                        <ArrowRight className="h-8 w-8 rotate-180 text-white" />
                                                                    </div>
                                                                    <h2 className="text-2xl font-bold">Return Asset</h2>
                                                                    <p className="mt-2 text-orange-100">Return {item.asset_code} to inventory</p>
                                                                </div>

                                                                <div className="p-6">
                                                                    {/* Asset Information Card */}
                                                                    <div className="mb-6 rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-orange-50 p-4">
                                                                        <div className="flex items-center gap-3">
                                                                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 text-white">
                                                                                <Tablet className="h-5 w-5" />
                                                                            </div>
                                                                            <div className="flex-1">
                                                                                <div className="font-semibold text-gray-800">Asset ID: {item.asset_code}</div>
                                                                                {item.serial_number && (
                                                                                    <div className="text-sm text-gray-600">Serial Number: {item.serial_number}</div>
                                                                                )}
                                                                                <div className="text-sm text-gray-600">Type: {item.type}</div>
                                                                            </div>
                                                                            <div className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700">
                                                                                Current Owner: {item.employee?.name ?? 'Unassigned'}
                                                                            </div>
                                                                        </div>
                                                                    </div>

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
                                                                        <input type="hidden" name="asset_id" value={item.id} />
                                                                        <input type="hidden" name="type" value="return" />

                                                                        <div>
                                                                            <div className="mb-2 flex items-center gap-2">
                                                                                <Calendar className="h-4 w-4 text-orange-600" />
                                                                                <Label className="font-medium text-gray-700">Return Date</Label>
                                                                            </div>
                                                                            <Input
                                                                                type="date"
                                                                                name="effective_date"
                                                                                className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500"
                                                                            />
                                                                        </div>

                                                                        <div>
                                                                            <div className="mb-2 flex items-center gap-2">
                                                                                <FileText className="h-4 w-4 text-orange-600" />
                                                                                <Label className="font-medium text-gray-700">Reason</Label>
                                                                            </div>
                                                                            <textarea
                                                                                name="reason"
                                                                                className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm shadow-sm outline-none focus:border-blue-500"
                                                                                rows={3}
                                                                                placeholder="Reason for return..."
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
                                                                                className="flex-1 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 px-6 py-3 text-white shadow-lg transition-all duration-200 hover:shadow-xl"
                                                                            >
                                                                                <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
                                                                                Submit Return Request
                                                                            </Button>
                                                                        </div>
                                                                    </form>
                                                                </div>
                                                            </DialogContent>
                                                        </Dialog>
                                                    )}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                                    <Tablet className="mx-auto h-12 w-12 text-gray-400" />
                                    <h3 className="mt-4 text-lg font-medium text-gray-900">No assets assigned</h3>
                                    <p className="mt-2 text-gray-500">
                                        You don't have any assets assigned to you at the moment.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Request Asset Section for Regular Users */}
                        {!isApprover && (
                            <div>
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="text-xl font-semibold text-gray-800">Request Asset</h3>
                                </div>
                                {availableAssets.length > 0 ? (
                                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                        {availableAssets.map((item) => (
                                            <Card
                                                key={item.id}
                                                className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                                            >
                                                <CardContent className="p-6">
                                                    <div className="flex items-start justify-between">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                                                                <Tablet className="h-6 w-6" />
                                                            </div>
                                                            <div>
                                                                <h4 className="font-semibold text-gray-800">{item.asset_code}</h4>
                                                                {item.serial_number && (
                                                                    <p className="text-sm text-gray-600">SN: {item.serial_number}</p>
                                                                )}
                                                                <p className="text-sm text-gray-600">{item.type}</p>
                                                            </div>
                                                        </div>
                                                        <Badge className={getStatusBadgeClass(item.status)}>
                                                            {item.status.replace('_', ' ')}
                                                        </Badge>
                                                    </div>

                                                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-600">
                                                        <div>
                                                            <span className="block text-gray-500">Model</span>
                                                            <span className="font-medium text-gray-800">{item.model ?? '-'}</span>
                                                        </div>
                                                        <div>
                                                            <span className="block text-gray-500">Department</span>
                                                            <span className="font-medium text-gray-800">{item.department ?? '-'}</span>
                                                        </div>
                                                    </div>

                                                    <div className="mt-4">
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-sm hover:shadow-md">
                                                                    <Plus className="mr-2 h-4 w-4" />
                                                                    Request Asset
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent className="max-w-2xl">
                                                                <div className="relative overflow-hidden rounded-t-xl bg-gradient-to-r from-blue-600 to-green-600 p-6 text-center text-white">
                                                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                                                                        <Plus className="h-8 w-8 text-white" />
                                                                    </div>
                                                                    <h2 className="text-2xl font-bold">Request Asset</h2>
                                                                    <p className="mt-2 text-blue-100">Request {item.asset_code} for your use</p>
                                                                </div>

                                                                <div className="p-6">
                                                                    {/* Asset Information Card */}
                                                                    <div className="mb-6 rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-blue-50 p-4">
                                                                        <div className="flex items-center gap-3">
                                                                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-white">
                                                                                <Tablet className="h-5 w-5" />
                                                                            </div>
                                                                            <div className="flex-1">
                                                                                <div className="font-semibold text-gray-800">Asset ID: {item.asset_code}</div>
                                                                                {item.serial_number && (
                                                                                    <div className="text-sm text-gray-600">Serial Number: {item.serial_number}</div>
                                                                                )}
                                                                                <div className="text-sm text-gray-600">Type: {item.type}</div>
                                                                            </div>
                                                                            <div className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                                                                                Status: {item.status}
                                                                            </div>
                                                                        </div>
                                                                    </div>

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
                                                                        <input type="hidden" name="asset_id" value={item.id} />
                                                                        <input type="hidden" name="type" value="request" />

                                                                        <div>
                                                                            <div className="mb-2 flex items-center gap-2">
                                                                                <Calendar className="h-4 w-4 text-blue-600" />
                                                                                <Label className="font-medium text-gray-700">Effective Date</Label>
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
                                                                                <Label className="font-medium text-gray-700">Request Reason</Label>
                                                                            </div>
                                                                            <textarea
                                                                                name="reason"
                                                                                className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm shadow-sm outline-none focus:border-blue-500"
                                                                                rows={3}
                                                                                placeholder="Why do you need this asset?"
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
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                                        <Tablet className="mx-auto h-12 w-12 text-gray-400" />
                                        <h3 className="mt-4 text-lg font-medium text-gray-900">No available assets</h3>
                                        <p className="mt-2 text-gray-500">
                                            There are currently no assets available for request.
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* All Assets Section */}
                        <div>
                            <h3 className="mb-4 text-xl font-semibold text-gray-800">All Assets</h3>
                            {filteredAssets.length > 0 ? (
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {filteredAssets.map((item) => (
                                        <Card
                                            key={item.id}
                                            className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                                        >
                                            <CardContent className="p-6">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                                                            <Tablet className="h-6 w-6" />
                                                        </div>
                                                        <div>
                                                            <h4 className="font-semibold text-gray-800">{item.asset_code}</h4>
                                                            {item.serial_number && (
                                                                <p className="text-sm text-gray-600">SN: {item.serial_number}</p>
                                                            )}
                                                            <p className="text-sm text-gray-600">{item.type}</p>
                                                        </div>
                                                    </div>
                                                    <Badge className={getStatusBadgeClass(item.status)}>
                                                        {item.status.replace('_', ' ')}
                                                    </Badge>
                                                </div>

                                                <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-600">
                                                    <div>
                                                        <span className="block text-gray-500">Owner</span>
                                                        <span className="font-medium text-gray-800">{item.employee?.name ?? '-'}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-gray-500">Department</span>
                                                        <span className="font-medium text-gray-800">{item.department ?? '-'}</span>
                                                    </div>
                                                </div>

                                                <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-600">
                                                    <div>
                                                        <span className="block text-gray-500">Model</span>
                                                        <span className="font-medium text-gray-800">{item.model ?? '-'}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-gray-500">Assigned Date</span>
                                                        <span className="font-medium text-gray-800">
                                                            {new Date(item.created_at).toLocaleDateString() ?? '-'}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="mt-4 flex gap-2">
                                                    {!isApprover && item.status === 'assigned' && item.employee?.email === auth.user.email && (
                                                        <>
                                                            <Dialog>
                                                                <DialogTrigger asChild>
                                                                    <Button className="flex-1 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-sm hover:shadow-md">
                                                                        Transfer
                                                                    </Button>
                                                                </DialogTrigger>
                                                                <DialogContent className="max-w-2xl">
                                                                    <div className="relative overflow-hidden rounded-t-xl bg-gradient-to-r from-blue-600 to-green-600 p-6 text-center text-white">
                                                                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                                                                            <ArrowRight className="h-8 w-8 text-white" />
                                                                        </div>
                                                                        <h2 className="text-2xl font-bold">Transfer Asset</h2>
                                                                        <p className="mt-2 text-blue-100">Transfer {item.asset_code} to another employee</p>
                                                                    </div>

                                                                    <div className="p-6">
                                                                        {/* Asset Information Card */}
                                                                        <div className="mb-6 rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-blue-50 p-4">
                                                                            <div className="flex items-center gap-3">
                                                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500 text-white">
                                                                                    <Tablet className="h-5 w-5" />
                                                                                </div>
                                                                                <div className="flex-1">
                                                                                    <div className="font-semibold text-gray-800">Asset ID: {item.asset_code}</div>
                                                                                    {item.serial_number && (
                                                                                        <div className="text-sm text-gray-600">Serial Number: {item.serial_number}</div>
                                                                                    )}
                                                                                    <div className="text-sm text-gray-600">Type: {item.type}</div>
                                                                                </div>
                                                                                <div className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                                                                                    Current Owner: {item.employee?.name ?? 'Unassigned'}
                                                                                </div>
                                                                            </div>
                                                                        </div>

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
                                                                            <input type="hidden" name="asset_id" value={item.id} />
                                                                            <input type="hidden" name="type" value="transfer" />

                                                                            <div className="grid gap-6 md:grid-cols-2">
                                                                                <div>
                                                                                    <div className="mb-2 flex items-center gap-2">
                                                                                        <User className="h-4 w-4 text-blue-600" />
                                                                                        <Label className="font-medium text-gray-700">To Employee</Label>
                                                                                    </div>
                                                                                    <Select name="target_employee_id">
                                                                                        <SelectTrigger className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500">
                                                                                            <SelectValue placeholder="Select employee" />
                                                                                        </SelectTrigger>
                                                                                        <SelectContent>
                                                                                            {employees
                                                                                                .filter((emp) => emp.id !== item.employee?.id)
                                                                                                .map((emp) => (
                                                                                                    <SelectItem key={emp.id} value={String(emp.id)}>
                                                                                                        {emp.name} ({emp.department})
                                                                                                    </SelectItem>
                                                                                                ))}
                                                                                        </SelectContent>
                                                                                    </Select>
                                                                                </div>

                                                                                <div>
                                                                                    <div className="mb-2 flex items-center gap-2">
                                                                                        <Building2 className="h-4 w-4 text-blue-600" />
                                                                                        <Label className="font-medium text-gray-700">To Department</Label>
                                                                                    </div>
                                                                                    <Select name="target_department">
                                                                                        <SelectTrigger className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500">
                                                                                            <SelectValue placeholder="Select department" />
                                                                                        </SelectTrigger>
                                                                                        <SelectContent>
                                                                                            {departments.map((dept) => (
                                                                                                <SelectItem key={dept} value={dept}>
                                                                                                    {dept}
                                                                                                </SelectItem>
                                                                                            ))}
                                                                                        </SelectContent>
                                                                                    </Select>
                                                                                </div>
                                                                            </div>

                                                                            <div>
                                                                                <div className="mb-2 flex items-center gap-2">
                                                                                    <Calendar className="h-4 w-4 text-blue-600" />
                                                                                    <Label className="font-medium text-gray-700">Transfer Date</Label>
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
                                                                                    <Label className="font-medium text-gray-700">Reason</Label>
                                                                                </div>
                                                                                <textarea
                                                                                    name="reason"
                                                                                    className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm shadow-sm outline-none focus:border-blue-500"
                                                                                    rows={3}
                                                                                    placeholder="Reason for transfer..."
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
                                                                                    <ArrowRight className="mr-2 h-5 w-5" />
                                                                                    Submit Transfer Request
                                                                                </Button>
                                                                            </div>
                                                                        </form>
                                                                    </div>
                                                                </DialogContent>
                                                            </Dialog>
                                                            <Dialog>
                                                                <DialogTrigger asChild>
                                                                    <Button
                                                                        variant="outline"
                                                                        className="flex-1 rounded-xl border-gray-300 bg-white text-gray-700 shadow-sm hover:bg-gray-50"
                                                                    >
                                                                        Return
                                                                    </Button>
                                                                </DialogTrigger>
                                                                <DialogContent className="max-w-2xl">
                                                                    <div className="relative overflow-hidden rounded-t-xl bg-gradient-to-r from-orange-500 to-red-500 p-6 text-center text-white">
                                                                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                                                                            <ArrowRight className="h-8 w-8 rotate-180 text-white" />
                                                                        </div>
                                                                        <h2 className="text-2xl font-bold">Return Asset</h2>
                                                                        <p className="mt-2 text-orange-100">Return {item.asset_code} to inventory</p>
                                                                    </div>

                                                                    <div className="p-6">
                                                                        {/* Asset Information Card */}
                                                                        <div className="mb-6 rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-orange-50 p-4">
                                                                            <div className="flex items-center gap-3">
                                                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 text-white">
                                                                                    <Tablet className="h-5 w-5" />
                                                                                </div>
                                                                                <div className="flex-1">
                                                                                    <div className="font-semibold text-gray-800">Asset ID: {item.asset_code}</div>
                                                                                    {item.serial_number && (
                                                                                        <div className="text-sm text-gray-600">Serial Number: {item.serial_number}</div>
                                                                                    )}
                                                                                    <div className="text-sm text-gray-600">Type: {item.type}</div>
                                                                                </div>
                                                                                <div className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700">
                                                                                    Current Owner: {item.employee?.name ?? 'Unassigned'}
                                                                                </div>
                                                                            </div>
                                                                        </div>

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
                                                                            <input type="hidden" name="asset_id" value={item.id} />
                                                                            <input type="hidden" name="type" value="return" />

                                                                            <div>
                                                                                <div className="mb-2 flex items-center gap-2">
                                                                                    <Calendar className="h-4 w-4 text-orange-600" />
                                                                                    <Label className="font-medium text-gray-700">Return Date</Label>
                                                                                </div>
                                                                                <Input
                                                                                    type="date"
                                                                                    name="effective_date"
                                                                                    className="h-11 rounded-xl border-gray-200 bg-white shadow-sm focus:border-orange-500"
                                                                                />
                                                                            </div>

                                                                            <div>
                                                                                <div className="mb-2 flex items-center gap-2">
                                                                                    <FileText className="h-4 w-4 text-orange-600" />
                                                                                    <Label className="font-medium text-gray-700">Return Reason</Label>
                                                                                </div>
                                                                                <textarea
                                                                                    name="reason"
                                                                                    className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm shadow-sm outline-none focus:border-orange-500"
                                                                                    rows={3}
                                                                                    placeholder="Why is this asset being returned?"
                                                                                    required
                                                                                />
                                                                            </div>

                                                                            <div className="pt-4">
                                                                                <Button
                                                                                    type="submit"
                                                                                    className="w-full rounded-xl bg-gradient-to-r from-orange-600 to-red-600 px-6 py-3 text-white shadow-lg transition-all duration-200 hover:shadow-xl"
                                                                                >
                                                                                    <ArrowRight className="mr-2 h-5 w-5 rotate-180" />
                                                                                    Submit Return Request
                                                                                </Button>
                                                                            </div>
                                                                        </form>
                                                                    </div>
                                                                </DialogContent>
                                                            </Dialog>
                                                        </>
                                                    )}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                                    <Tablet className="mx-auto h-12 w-12 text-gray-400" />
                                    <h3 className="mt-4 text-lg font-medium text-gray-900">No assets found</h3>
                                    <p className="mt-2 text-gray-500">
                                        No assets match your current search and filter criteria.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}