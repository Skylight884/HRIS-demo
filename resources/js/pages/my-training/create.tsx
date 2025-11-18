import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import {
    BookOpen,
    Calendar,
    Clock,
    DollarSign,
    MapPin,
    User,
    ArrowLeft,
    Save,
    Users,
    FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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
    duration: string;
    available_spots: number;
}

interface Props {
    employee: {
        id: number;
        name: string;
        email: string;
        department: string;
        position: string;
    } | null;
    availablePrograms: TrainingProgram[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Pelatihan & Pengembangan', href: '/my-training' },
    { title: 'Daftar Pelatihan Baru', href: '#' },
];

export default function CreateTraining({ employee, availablePrograms }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        training_program_id: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/my-training');
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Daftar Pelatihan Baru - HRIS Rumah Sakit Mata" />
            
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-green-50">
                <div className="mx-auto max-w-7xl px-6 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg">
                            <BookOpen className="h-10 w-10" />
                        </div>
                        <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent">
                            Daftar Pelatihan Baru
                        </h1>
                        <p className="mt-2 text-xl text-gray-600">Pilih dan daftar pelatihan yang tersedia untuk pengembangan karir Anda</p>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-3">
                        {/* Main Content */}
                        <div className="lg:col-span-2">
                            <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                                <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
                                    <CardTitle className="flex items-center gap-2 text-blue-800">
                                        <BookOpen className="h-5 w-5" />
                                        Formulir Pendaftaran Pelatihan
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Employee Info */}
                                        {employee && (
                                            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                                                <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-800">
                                                    <User className="h-5 w-5" />
                                                    Informasi Karyawan
                                                </h3>
                                                <div className="grid gap-2 md:grid-cols-2">
                                                    <div>
                                                        <p className="text-sm text-gray-600">Nama</p>
                                                        <p className="font-medium text-gray-900">{employee.name}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-600">Email</p>
                                                        <p className="font-medium text-gray-900">{employee.email}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-600">Departemen</p>
                                                        <p className="font-medium text-gray-900">{employee.department}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-600">Jabatan</p>
                                                        <p className="font-medium text-gray-900">{employee.position}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Training Selection */}
                                        <div>
                                            <Label htmlFor="training_program_id" className="mb-2 block text-sm font-medium text-gray-700">
                                                Pilih Pelatihan
                                            </Label>
                                            <Select
                                                value={data.training_program_id}
                                                onValueChange={(value) => setData('training_program_id', value)}
                                            >
                                                <SelectTrigger className="h-12 rounded-xl border-gray-300 bg-white shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                                                    <SelectValue placeholder="Pilih program pelatihan yang tersedia" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {availablePrograms.length > 0 ? (
                                                        availablePrograms.map((program) => (
                                                            <SelectItem key={program.id} value={program.id.toString()}>
                                                                {program.title} - {program.provider}
                                                            </SelectItem>
                                                        ))
                                                    ) : (
                                                        <SelectItem value="" disabled>
                                                            Tidak ada program pelatihan yang tersedia
                                                        </SelectItem>
                                                    )}
                                                </SelectContent>
                                            </Select>
                                            {errors.training_program_id && (
                                                <p className="mt-1 text-sm text-red-600">{errors.training_program_id}</p>
                                            )}
                                        </div>

                                        {/* Training Details Preview */}
                                        {data.training_program_id && (
                                            <div className="rounded-lg border border-gray-200 bg-blue-50 p-4">
                                                <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-blue-800">
                                                    <FileText className="h-5 w-5" />
                                                    Detail Pelatihan
                                                </h3>
                                                {(() => {
                                                    const selectedProgram = availablePrograms.find(
                                                        (p) => p.id.toString() === data.training_program_id
                                                    );
                                                    return selectedProgram ? (
                                                        <div className="space-y-4">
                                                            <div>
                                                                <h4 className="text-xl font-bold text-gray-900">{selectedProgram.title}</h4>
                                                                <p className="mt-1 text-gray-600">{selectedProgram.description}</p>
                                                            </div>
                                                            
                                                            <div className="grid gap-4 md:grid-cols-2">
                                                                <div className="flex items-start gap-3">
                                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                                                                        <Calendar className="h-5 w-5" />
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-sm text-gray-500">Tanggal Pelatihan</p>
                                                                        <p className="font-medium text-gray-900">
                                                                            {formatDate(selectedProgram.start_date)} - {formatDate(selectedProgram.end_date)}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                                
                                                                <div className="flex items-start gap-3">
                                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600">
                                                                        <Clock className="h-5 w-5" />
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-sm text-gray-500">Durasi</p>
                                                                        <p className="font-medium text-gray-900">{selectedProgram.duration}</p>
                                                                    </div>
                                                                </div>
                                                                
                                                                <div className="flex items-start gap-3">
                                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                                                                        <MapPin className="h-5 w-5" />
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-sm text-gray-500">Lokasi</p>
                                                                        <p className="font-medium text-gray-900">{selectedProgram.location}</p>
                                                                    </div>
                                                                </div>
                                                                
                                                                <div className="flex items-start gap-3">
                                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100 text-yellow-600">
                                                                        <DollarSign className="h-5 w-5" />
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-sm text-gray-500">Biaya</p>
                                                                        <p className="font-medium text-gray-900">
                                                                            {selectedProgram.cost_per_participant > 0 
                                                                                ? formatCurrency(selectedProgram.cost_per_participant)
                                                                                : 'Gratis'}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                                
                                                                <div className="flex items-start gap-3">
                                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                                                                        <Users className="h-5 w-5" />
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-sm text-gray-500">Kapasitas</p>
                                                                        <p className="font-medium text-gray-900">
                                                                            {selectedProgram.available_spots} dari {selectedProgram.capacity} tersisa
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                                
                                                                <div className="flex items-start gap-3">
                                                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-red-600">
                                                                        <BookOpen className="h-5 w-5" />
                                                                    </div>
                                                                    <div>
                                                                        <p className="text-sm text-gray-500">Tipe</p>
                                                                        <p className="font-medium text-gray-900 capitalize">{selectedProgram.type}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ) : null;
                                                })()}
                                            </div>
                                        )}

                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap gap-4 pt-4">
                                            <Link
                                                href="/my-training"
                                                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:bg-gray-50"
                                            >
                                                <ArrowLeft className="h-4 w-4" />
                                                Kembali
                                            </Link>
                                            
                                            <Button
                                                type="submit"
                                                disabled={processing || !data.training_program_id}
                                                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 px-6 py-3 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:from-blue-600 hover:to-green-600 disabled:opacity-50"
                                            >
                                                {processing ? (
                                                    <>
                                                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                                                        Memproses...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Save className="h-4 w-4" />
                                                        Daftar Pelatihan
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Info Card */}
                            <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                                <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
                                    <CardTitle className="flex items-center gap-2 text-green-800">
                                        <BookOpen className="h-5 w-5" />
                                        Informasi
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <div className="space-y-4">
                                        <div className="rounded-lg border border-gray-200 p-4">
                                            <h4 className="font-semibold text-gray-800">Cara Mendaftar</h4>
                                            <ol className="mt-2 space-y-2 text-sm text-gray-600">
                                                <li>1. Pilih program pelatihan dari daftar</li>
                                                <li>2. Tinjau detail pelatihan</li>
                                                <li>3. Klik tombol "Daftar Pelatihan"</li>
                                                <li>4. Tunggu konfirmasi dari HR</li>
                                            </ol>
                                        </div>
                                        
                                        <div className="rounded-lg border border-gray-200 p-4">
                                            <h4 className="font-semibold text-gray-800">Catatan Penting</h4>
                                            <ul className="mt-2 space-y-2 text-sm text-gray-600">
                                                <li>• Pastikan jadwal Anda sesuai dengan tanggal pelatihan</li>
                                                <li>• Biaya pelatihan akan ditanggung oleh perusahaan</li>
                                                <li>• Sertifikat akan diberikan setelah menyelesaikan pelatihan</li>
                                            </ul>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Available Programs Count */}
                            <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
                                    <CardTitle className="flex items-center gap-2 text-purple-800">
                                        <Users className="h-5 w-5" />
                                        Statistik
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <div className="space-y-4">
                                        <div className="text-center">
                                            <p className="text-3xl font-bold text-purple-600">{availablePrograms.length}</p>
                                            <p className="text-sm text-gray-600">Program Tersedia</p>
                                        </div>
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