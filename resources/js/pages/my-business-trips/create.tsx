import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Calendar, MapPin, Plane, Upload } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Perjalanan Dinas Saya', href: '/my-business-trips' },
    { title: 'Ajukan Perjalanan Dinas', href: '#' },
];

interface Employee {
    id: number;
    name: string;
    employee_id: string;
    department: string;
    position: string;
    email: string;
}

export default function BusinessTripCreate({ employee }: { employee: Employee }) {
    const { data, setData, post, processing, errors } = useForm({
        destination: '',
        purpose: '',
        start_date: '',
        end_date: '',
        estimated_cost: '',
        accommodation: '',
        transportation: '',
        notes: '',
        attachments: [] as File[],
    });

    const [dragActive, setDragActive] = useState(false);

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        // For now, just show success message - in real app would submit to backend
        alert('Pengajuan perjalanan dinas berhasil dikirim!');
    };

    const formatRupiahInput = (value: string) => {
        // Remove all non-numeric characters except dots and commas
        const numericValue = value.replace(/[^\d]/g, '');

        if (!numericValue) return '';

        // Format with thousand separators
        const formatted = parseInt(numericValue).toLocaleString('id-ID');
        return `Rp ${formatted}`;
    };

    const handleCostChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatRupiahInput(e.target.value);
        setData('estimated_cost', formatted);
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const files = Array.from(e.dataTransfer.files);
            setData('attachments', [...data.attachments, ...files]);
        }
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setData('attachments', [...data.attachments, ...files]);
        }
    };

    const removeFile = (index: number) => {
        const newAttachments = data.attachments.filter((_, i) => i !== index);
        setData('attachments', newAttachments);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Ajukan Perjalanan Dinas - HRIS" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
                {/* Header */}
                <div className="border-b border-gray-200 bg-white shadow-sm">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <Link
                                    href="/my-business-trips"
                                    className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                                >
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Kembali
                                </Link>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Plane className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">Ajukan Perjalanan Dinas</h1>
                                    <p className="text-gray-600">Formulir pengajuan perjalanan dinas baru</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Employee Information Card */}
                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h3 className="mb-4 text-lg font-semibold text-gray-900">Informasi Pemohon</h3>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Nama</label>
                                    <p className="font-medium text-gray-900">{employee.name}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">ID Karyawan</label>
                                    <p className="font-medium text-gray-900">{employee.employee_id}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Departemen</label>
                                    <p className="font-medium text-gray-900">{employee.department}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Posisi</label>
                                    <p className="font-medium text-gray-900">{employee.position}</p>
                                </div>
                            </div>
                        </div>

                        {/* Trip Details Card */}
                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h3 className="mb-6 text-lg font-semibold text-gray-900">Detail Perjalanan Dinas</h3>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <label htmlFor="destination" className="block text-sm font-medium text-gray-700">
                                        Destinasi <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative mt-1">
                                        <MapPin className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="text"
                                            id="destination"
                                            value={data.destination}
                                            onChange={(e) => setData('destination', e.target.value)}
                                            className="block w-full rounded-lg border border-gray-300 bg-white py-3 pr-3 pl-10 text-sm placeholder-gray-400 shadow-sm transition-colors focus:border-blue-500 focus:ring-blue-500"
                                            placeholder="Contoh: Jakarta, Surabaya, Bali"
                                            required
                                        />
                                    </div>
                                    {errors.destination && <p className="mt-1 text-sm text-red-600">{errors.destination}</p>}
                                </div>

                                <div>
                                    <label htmlFor="purpose" className="block text-sm font-medium text-gray-700">
                                        Tujuan Perjalanan <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="purpose"
                                        value={data.purpose}
                                        onChange={(e) => setData('purpose', e.target.value)}
                                        className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm placeholder-gray-400 shadow-sm transition-colors focus:border-blue-500 focus:ring-blue-500"
                                        placeholder="Contoh: Meeting dengan klien, Training, Seminar"
                                        required
                                    />
                                    {errors.purpose && <p className="mt-1 text-sm text-red-600">{errors.purpose}</p>}
                                </div>

                                <div>
                                    <label htmlFor="start_date" className="block text-sm font-medium text-gray-700">
                                        Tanggal Mulai <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative mt-1">
                                        <Calendar className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="date"
                                            id="start_date"
                                            value={data.start_date}
                                            onChange={(e) => setData('start_date', e.target.value)}
                                            className="block w-full rounded-lg border border-gray-300 bg-white py-3 pr-3 pl-10 text-sm shadow-sm transition-colors focus:border-blue-500 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                    {errors.start_date && <p className="mt-1 text-sm text-red-600">{errors.start_date}</p>}
                                </div>

                                <div>
                                    <label htmlFor="end_date" className="block text-sm font-medium text-gray-700">
                                        Tanggal Selesai <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative mt-1">
                                        <Calendar className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="date"
                                            id="end_date"
                                            value={data.end_date}
                                            onChange={(e) => setData('end_date', e.target.value)}
                                            className="block w-full rounded-lg border border-gray-300 bg-white py-3 pr-3 pl-10 text-sm shadow-sm transition-colors focus:border-blue-500 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                    {errors.end_date && <p className="mt-1 text-sm text-red-600">{errors.end_date}</p>}
                                </div>

                                <div>
                                    <label htmlFor="estimated_cost" className="block text-sm font-medium text-gray-700">
                                        Estimasi Biaya <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="estimated_cost"
                                        value={data.estimated_cost}
                                        onChange={handleCostChange}
                                        className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm placeholder-gray-400 shadow-sm transition-colors focus:border-blue-500 focus:ring-blue-500"
                                        placeholder="Rp 0"
                                        required
                                    />
                                    {errors.estimated_cost && <p className="mt-1 text-sm text-red-600">{errors.estimated_cost}</p>}
                                </div>

                                <div>
                                    <label htmlFor="accommodation" className="block text-sm font-medium text-gray-700">
                                        Akomodasi
                                    </label>
                                    <input
                                        type="text"
                                        id="accommodation"
                                        value={data.accommodation}
                                        onChange={(e) => setData('accommodation', e.target.value)}
                                        className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm placeholder-gray-400 shadow-sm transition-colors focus:border-blue-500 focus:ring-blue-500"
                                        placeholder="Contoh: Hotel Grand Indonesia"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label htmlFor="transportation" className="block text-sm font-medium text-gray-700">
                                        Transportasi
                                    </label>
                                    <input
                                        type="text"
                                        id="transportation"
                                        value={data.transportation}
                                        onChange={(e) => setData('transportation', e.target.value)}
                                        className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm placeholder-gray-400 shadow-sm transition-colors focus:border-blue-500 focus:ring-blue-500"
                                        placeholder="Contoh: Pesawat, Kereta Api, Bus"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
                                        Catatan Tambahan
                                    </label>
                                    <textarea
                                        id="notes"
                                        rows={4}
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm placeholder-gray-400 shadow-sm transition-colors focus:border-blue-500 focus:ring-blue-500"
                                        placeholder="Jelaskan detail tambahan mengenai perjalanan dinas ini..."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* File Upload Card */}
                        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h3 className="mb-4 text-lg font-semibold text-gray-900">Dokumen Pendukung</h3>
                            <div
                                className={`relative rounded-lg border-2 border-dashed p-6 transition-colors ${
                                    dragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                                }`}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                            >
                                <div className="text-center">
                                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                    <div className="mt-6">
                                        <label htmlFor="file-upload" className="cursor-pointer">
                                            <span className="rounded-md bg-gradient-to-r from-blue-600 to-green-600 px-4 py-2 text-sm font-medium text-white hover:from-blue-700 hover:to-green-700">
                                                Pilih File
                                            </span>
                                            <input
                                                id="file-upload"
                                                name="file-upload"
                                                type="file"
                                                multiple
                                                className="sr-only"
                                                onChange={handleFileInput}
                                                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                                            />
                                        </label>
                                        <p className="mt-3 text-sm text-gray-600">atau seret file ke sini</p>
                                    </div>
                                    <p className="mt-2 text-xs text-gray-500">PDF, DOC, DOCX, JPG, JPEG, PNG hingga 10MB</p>
                                </div>
                            </div>

                            {/* File List */}
                            {data.attachments.length > 0 && (
                                <div className="mt-4">
                                    <h4 className="text-sm font-medium text-gray-900">File yang dipilih:</h4>
                                    <ul className="mt-2 divide-y divide-gray-200">
                                        {data.attachments.map((file, index) => (
                                            <li key={index} className="flex items-center justify-between py-2">
                                                <span className="text-sm text-gray-600">{file.name}</span>
                                                <button type="button" onClick={() => removeFile(index)} className="text-red-600 hover:text-red-800">
                                                    Hapus
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end space-x-4">
                            <Link
                                href="/my-business-trips"
                                className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                            >
                                Batal
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center rounded-lg border border-transparent bg-gradient-to-r from-blue-600 to-green-600 px-8 py-3 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:from-blue-700 hover:to-green-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50"
                            >
                                {processing ? 'Mengirim...' : 'Ajukan Perjalanan Dinas'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}












