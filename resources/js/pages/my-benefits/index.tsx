import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Building, CreditCard, Heart, Shield, User } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'BPJS & Kesejahteraan', href: '/my-benefits' },
];

export default function MyBenefitsIndex({ employee }: any) {
    // Mock data - in real app this would come from database
    const benefits = {
        bpjsKesehatan: {
            number: 'BPJS-KES-1234567890',
            status: 'Active',
            level: 'Level 1',
            coverage: 'Faskes 1 & 2',
            validUntil: '2025-12-31',
        },
        bpjsKetenagakerjaan: {
            number: 'BPJS-TK-0987654321',
            status: 'Active',
            type: 'JHT, JKK, JKM',
            coverage: 'Full Coverage',
            validUntil: '2025-12-31',
        },
        additionalBenefits: [
            {
                name: 'Asuransi Jiwa',
                provider: 'AIA',
                coverage: 'Rp 50,000,000',
                status: 'Active',
            },
            {
                name: 'Asuransi Kesehatan Tambahan',
                provider: 'Allianz',
                coverage: 'Rp 25,000,000',
                status: 'Active',
            },
        ],
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="BPJS & Kesejahteraan - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-green-50">
                <div className="mx-auto max-w-7xl px-6 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg">
                            <Heart className="h-10 w-10" />
                        </div>
                        <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent">
                            BPJS & Kesejahteraan
                        </h1>
                        <p className="mt-2 text-xl text-gray-600">Informasi lengkap jaminan sosial dan kesejahteraan Anda</p>
                        <div className="mt-3 flex items-center justify-center gap-2">
                            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                                {employee?.name || 'Employee'}
                            </Badge>
                            <Badge variant="secondary" className="bg-green-100 text-green-700">
                                {employee?.department || 'Department'}
                            </Badge>
                        </div>
                    </div>

                    <div className="space-y-8">
                        {/* Employee Info Card */}
                        <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                            <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
                                <CardTitle className="flex items-center gap-2 text-blue-800">
                                    <User className="h-5 w-5" />
                                    Informasi Karyawan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid gap-4 md:grid-cols-3">
                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">Nama</p>
                                        <p className="text-lg font-semibold text-gray-800">{employee?.name || 'N/A'}</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">Departemen</p>
                                        <p className="text-lg font-semibold text-gray-800">{employee?.department || 'N/A'}</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">Jabatan</p>
                                        <p className="text-lg font-semibold text-gray-800">{employee?.position || 'N/A'}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* BPJS Kesehatan */}
                        <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
                                <CardTitle className="flex items-center gap-2 text-green-800">
                                    <Shield className="h-5 w-5" />
                                    BPJS Kesehatan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">Nomor BPJS</p>
                                        <p className="text-lg font-semibold text-gray-800">{benefits.bpjsKesehatan.number}</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">Status</p>
                                        <Badge className="bg-green-100 text-green-700">{benefits.bpjsKesehatan.status}</Badge>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">Level</p>
                                        <p className="text-lg font-semibold text-gray-800">{benefits.bpjsKesehatan.level}</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">Berlaku Sampai</p>
                                        <p className="text-lg font-semibold text-gray-800">
                                            {new Date(benefits.bpjsKesehatan.validUntil).toLocaleDateString('id-ID')}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-4 rounded-lg bg-green-50 p-4">
                                    <p className="text-sm text-green-700">
                                        <strong>Cakupan:</strong> {benefits.bpjsKesehatan.coverage}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* BPJS Ketenagakerjaan */}
                        <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
                                <CardTitle className="flex items-center gap-2 text-blue-800">
                                    <Building className="h-5 w-5" />
                                    BPJS Ketenagakerjaan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">Nomor BPJS</p>
                                        <p className="text-lg font-semibold text-gray-800">{benefits.bpjsKetenagakerjaan.number}</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">Status</p>
                                        <Badge className="bg-green-100 text-green-700">{benefits.bpjsKetenagakerjaan.status}</Badge>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">Jenis</p>
                                        <p className="text-lg font-semibold text-gray-800">{benefits.bpjsKetenagakerjaan.type}</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-sm text-gray-600">Berlaku Sampai</p>
                                        <p className="text-lg font-semibold text-gray-800">
                                            {new Date(benefits.bpjsKetenagakerjaan.validUntil).toLocaleDateString('id-ID')}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-4 rounded-lg bg-blue-50 p-4">
                                    <p className="text-sm text-blue-700">
                                        <strong>Cakupan:</strong> {benefits.bpjsKetenagakerjaan.coverage}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Additional Benefits */}
                        <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
                                <CardTitle className="flex items-center gap-2 text-purple-800">
                                    <CreditCard className="h-5 w-5" />
                                    Manfaat Tambahan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="space-y-4">
                                    {benefits.additionalBenefits.map((benefit, index) => (
                                        <div key={index} className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                                                    <Heart className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-gray-800">{benefit.name}</h4>
                                                    <p className="text-sm text-gray-600">Provider: {benefit.provider}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm text-gray-600">Cakupan</p>
                                                <p className="font-semibold text-gray-800">{benefit.coverage}</p>
                                                <Badge className="mt-1 bg-green-100 text-green-700">{benefit.status}</Badge>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Information */}
                        <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                            <CardContent className="p-6">
                                <div className="text-center">
                                    <h3 className="mb-2 text-lg font-semibold text-gray-800">Informasi Penting</h3>
                                    <p className="text-gray-600">
                                        Untuk pertanyaan atau perubahan data BPJS, silakan hubungi tim HR melalui email{' '}
                                        <span className="text-blue-600">hr@hris.com</span> atau ext. 123
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}






