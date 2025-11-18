import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, BookOpen, Calendar, DollarSign, MapPin, Save, Users } from 'lucide-react';
import React from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Training & Development', href: '/training' },
    { title: 'Create New Program', href: '/training/create' },
];

export default function CreateTraining() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        type: 'internal',
        provider: '',
        start_date: '',
        end_date: '',
        location: '',
        capacity: '',
        cost_per_participant: '',
        status: 'upcoming',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/training');
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create New Training Program" />

            <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create New Training Program</h1>
                            <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Add a new training program for employees</p>
                        </div>

                        <Link
                            href="/training"
                            className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Programs
                        </Link>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BookOpen className="h-5 w-5" />
                            Training Program Details
                        </CardTitle>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Fill in the details for the new training program</p>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                {/* Title */}
                                <div className="md:col-span-2">
                                    <Label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Program Title
                                    </Label>
                                    <Input
                                        id="title"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        placeholder="Enter training program title"
                                        className="mt-1"
                                    />
                                    {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                                </div>

                                {/* Description */}
                                <div className="md:col-span-2">
                                    <Label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Description
                                    </Label>
                                    <textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setData('description', e.target.value)}
                                        placeholder="Enter program description"
                                        rows={4}
                                        className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:outline-none sm:text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    />
                                    {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                                </div>

                                {/* Type */}
                                <div>
                                    <Label htmlFor="type" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Training Type
                                    </Label>
                                    <Select value={data.type} onValueChange={(value) => setData('type', value)}>
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="internal">Internal</SelectItem>
                                            <SelectItem value="external">External</SelectItem>
                                            <SelectItem value="online">Online</SelectItem>
                                            <SelectItem value="workshop">Workshop</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type}</p>}
                                </div>

                                {/* Provider */}
                                <div>
                                    <Label htmlFor="provider" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Provider
                                    </Label>
                                    <Input
                                        id="provider"
                                        value={data.provider}
                                        onChange={(e) => setData('provider', e.target.value)}
                                        placeholder="Enter provider name"
                                        className="mt-1"
                                    />
                                    {errors.provider && <p className="mt-1 text-sm text-red-600">{errors.provider}</p>}
                                </div>

                                {/* Start Date */}
                                <div>
                                    <Label htmlFor="start_date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Start Date
                                    </Label>
                                    <div className="relative mt-1">
                                        <Input
                                            id="start_date"
                                            type="date"
                                            value={data.start_date}
                                            onChange={(e) => setData('start_date', e.target.value)}
                                            className="pl-10"
                                        />
                                        <Calendar className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    </div>
                                    {errors.start_date && <p className="mt-1 text-sm text-red-600">{errors.start_date}</p>}
                                </div>

                                {/* End Date */}
                                <div>
                                    <Label htmlFor="end_date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        End Date
                                    </Label>
                                    <div className="relative mt-1">
                                        <Input
                                            id="end_date"
                                            type="date"
                                            value={data.end_date}
                                            onChange={(e) => setData('end_date', e.target.value)}
                                            className="pl-10"
                                        />
                                        <Calendar className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    </div>
                                    {errors.end_date && <p className="mt-1 text-sm text-red-600">{errors.end_date}</p>}
                                </div>

                                {/* Location */}
                                <div>
                                    <Label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Location
                                    </Label>
                                    <div className="relative mt-1">
                                        <Input
                                            id="location"
                                            value={data.location}
                                            onChange={(e) => setData('location', e.target.value)}
                                            placeholder="Enter location"
                                            className="pl-10"
                                        />
                                        <MapPin className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    </div>
                                    {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
                                </div>

                                {/* Capacity */}
                                <div>
                                    <Label htmlFor="capacity" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Capacity
                                    </Label>
                                    <div className="relative mt-1">
                                        <Input
                                            id="capacity"
                                            type="number"
                                            value={data.capacity}
                                            onChange={(e) => setData('capacity', e.target.value)}
                                            placeholder="Enter capacity"
                                            className="pl-10"
                                        />
                                        <Users className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    </div>
                                    {errors.capacity && <p className="mt-1 text-sm text-red-600">{errors.capacity}</p>}
                                </div>

                                {/* Cost per Participant */}
                                <div>
                                    <Label htmlFor="cost_per_participant" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Cost per Participant (IDR)
                                    </Label>
                                    <div className="relative mt-1">
                                        <Input
                                            id="cost_per_participant"
                                            type="number"
                                            value={data.cost_per_participant}
                                            onChange={(e) => setData('cost_per_participant', e.target.value)}
                                            placeholder="Enter cost"
                                            className="pl-10"
                                        />
                                        <DollarSign className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                    </div>
                                    {errors.cost_per_participant && <p className="mt-1 text-sm text-red-600">{errors.cost_per_participant}</p>}
                                </div>

                                {/* Status */}
                                <div>
                                    <Label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Status
                                    </Label>
                                    <Select value={data.status} onValueChange={(value) => setData('status', value)}>
                                        <SelectTrigger className="mt-1">
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="upcoming">Upcoming</SelectItem>
                                            <SelectItem value="ongoing">Ongoing</SelectItem>
                                            <SelectItem value="completed">Completed</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status}</p>}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 border-t border-gray-200 pt-6 dark:border-gray-700">
                                <Link
                                    href="/training"
                                    className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    Cancel
                                </Link>
                                <Button type="submit" disabled={processing} className="inline-flex items-center">
                                    <Save className="mr-2 h-4 w-4" />
                                    Create Program
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
