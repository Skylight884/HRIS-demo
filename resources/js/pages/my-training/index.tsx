import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Award, BookOpen, Calendar, Clock, GraduationCap, TrendingUp, User } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Pelatihan & Pengembangan', href: '/my-training' },
];

export default function MyTrainingIndex({ employee, completed, ongoing, enrolled, skills }: any) {
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'completed':
                return <Badge className="bg-green-100 text-green-700">Selesai</Badge>;
            case 'ongoing':
                return <Badge className="bg-blue-100 text-blue-700">Sedang Berlangsung</Badge>;
            case 'scheduled':
                return <Badge className="bg-yellow-100 text-yellow-700">Terjadwal</Badge>;
            default:
                return <Badge className="bg-gray-100 text-gray-600">{status}</Badge>;
        }
    };

    const getScoreBadge = (score: string) => {
        const scoreNum = parseInt(score.split('/')[0]);
        if (scoreNum >= 90) return <Badge className="bg-green-100 text-green-700">Excellent</Badge>;
        if (scoreNum >= 80) return <Badge className="bg-blue-100 text-blue-700">Good</Badge>;
        if (scoreNum >= 70) return <Badge className="bg-yellow-100 text-yellow-700">Fair</Badge>;
        return <Badge className="bg-red-100 text-red-700">Needs Improvement</Badge>;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pelatihan & Pengembangan - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-green-50">
                <div className="mx-auto max-w-7xl px-6 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg">
                            <GraduationCap className="h-10 w-10" />
                        </div>
                        <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent">
                            Pelatihan & Pengembangan
                        </h1>
                        <p className="mt-2 text-xl text-gray-600">Pantau kemajuan pelatihan dan pengembangan karir Anda</p>
                        <div className="mt-3 flex items-center justify-center gap-2">
                            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                                {completed?.length || 0} Selesai
                            </Badge>
                            <Badge variant="secondary" className="bg-green-100 text-green-700">
                                {employee?.name || 'Employee'}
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

                        {/* Skills Assessment */}
                        <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
                                <CardTitle className="flex items-center gap-2 text-purple-800">
                                    <TrendingUp className="h-5 w-5" />
                                    Penilaian Kompetensi
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid gap-4 md:grid-cols-2">
                                    {skills?.map((skill: any, index: number) => (
                                        <div key={index} className="rounded-lg border border-gray-200 p-4">
                                            <div className="mb-2 flex items-center justify-between">
                                                <h4 className="font-semibold text-gray-800">{skill.name}</h4>
                                                <Badge className="bg-blue-100 text-blue-700">{skill.level}</Badge>
                                            </div>
                                            <div className="mb-2">
                                                <div className="flex justify-between text-sm text-gray-600">
                                                    <span>Progress</span>
                                                    <span>{skill.progress}%</span>
                                                </div>
                                                <div className="mt-1 h-2 w-full rounded-full bg-gray-200">
                                                    <div
                                                        className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-green-500"
                                                        style={{ width: `${skill.progress}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Completed Training */}
                        <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
                                <CardTitle className="flex items-center gap-2 text-green-800">
                                    <Award className="h-5 w-5" />
                                    Pelatihan Selesai
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="space-y-4">
                                    {completed?.length ? (
                                        completed.map((training: any) => (
                                            <div
                                                key={training.id}
                                                className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-green-600">
                                                        <GraduationCap className="h-6 w-6" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold text-gray-800">
                                                            {training.trainingProgram?.title || 'Training Program'}
                                                        </h4>
                                                        <p className="text-sm text-gray-600">
                                                            Provider: {training.trainingProgram?.provider || 'N/A'}
                                                        </p>
                                                        <div className="mt-1 flex items-center gap-4 text-xs text-gray-500">
                                                            <span className="flex items-center gap-1">
                                                                <Calendar className="h-3 w-3" />
                                                                {training.completion_date
                                                                    ? new Date(training.completion_date).toLocaleDateString('id-ID')
                                                                    : 'N/A'}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <Clock className="h-3 w-3" />
                                                                {training.trainingProgram?.capacity || 'N/A'} participants
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    {training.score && getScoreBadge(training.score.toString())}
                                                    <p className="mt-1 text-sm text-gray-600">Score: {training.score || 'N/A'}</p>
                                                    <p className="text-xs text-gray-500">Certificate: {training.certificate_issued ? 'Yes' : 'No'}</p>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
                                            Belum ada pelatihan yang selesai.
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Ongoing Training */}
                        <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
                                <CardTitle className="flex items-center gap-2 text-blue-800">
                                    <BookOpen className="h-5 w-5" />
                                    Pelatihan Sedang Berlangsung
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="space-y-4">
                                    {ongoing?.length ? (
                                        ongoing.map((training: any) => (
                                            <div
                                                key={training.id}
                                                className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                                                        <BookOpen className="h-6 w-6" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold text-gray-800">
                                                            {training.trainingProgram?.title || 'Training Program'}
                                                        </h4>
                                                        <p className="text-sm text-gray-600">
                                                            Provider: {training.trainingProgram?.provider || 'N/A'}
                                                        </p>
                                                        <div className="mt-1 flex items-center gap-4 text-xs text-gray-500">
                                                            <span className="flex items-center gap-1">
                                                                <Calendar className="h-3 w-3" />
                                                                {training.start_date
                                                                    ? new Date(training.start_date).toLocaleDateString('id-ID')
                                                                    : 'N/A'}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <Clock className="h-3 w-3" />
                                                                {training.trainingProgram?.capacity || 'N/A'} participants
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    {getStatusBadge(training.status)}
                                                    <p className="mt-1 text-sm text-gray-600">Progress: {training.progress_percentage}%</p>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
                                            Tidak ada pelatihan yang sedang berlangsung.
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Upcoming Training */}
                        <Card className="overflow-hidden rounded-xl border-gray-200 bg-white shadow-sm">
                            <CardHeader className="bg-gradient-to-r from-yellow-50 to-orange-50">
                                <CardTitle className="flex items-center gap-2 text-yellow-800">
                                    <Calendar className="h-5 w-5" />
                                    Pelatihan Terjadwal
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="space-y-4">
                                    {enrolled?.length ? (
                                        enrolled.map((training: any) => (
                                            <div
                                                key={training.id}
                                                className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-100 text-yellow-600">
                                                        <Calendar className="h-6 w-6" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold text-gray-800">
                                                            {training.trainingProgram?.title || 'Training Program'}
                                                        </h4>
                                                        <p className="text-sm text-gray-600">
                                                            Provider: {training.trainingProgram?.provider || 'N/A'}
                                                        </p>
                                                        <div className="mt-1 flex items-center gap-4 text-xs text-gray-500">
                                                            <span className="flex items-center gap-1">
                                                                <Calendar className="h-3 w-3" />
                                                                {training.enrollment_date
                                                                    ? new Date(training.enrollment_date).toLocaleDateString('id-ID')
                                                                    : 'N/A'}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <Clock className="h-3 w-3" />
                                                                {training.trainingProgram?.capacity || 'N/A'} participants
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right">{getStatusBadge(training.status)}</div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
                                            Tidak ada pelatihan terjadwal.
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Actions */}
                        <div className="flex justify-center">
                            <Button
                                asChild
                                className="rounded-xl bg-gradient-to-r from-blue-500 to-green-500 px-8 py-3 text-white shadow-lg hover:from-blue-600 hover:to-green-600"
                            >
                                <Link href="/my-training/create">
                                    <BookOpen className="mr-2 h-5 w-5" />
                                    Daftar Pelatihan Baru
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
