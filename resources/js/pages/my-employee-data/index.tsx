import AppLayout from '@/layouts/app-layout';
import { Head, usePage } from '@inertiajs/react';
import { Award, Briefcase, Building, Calendar, Download, Eye, FileText, GraduationCap, Mail, Phone, User } from 'lucide-react';

export default function MyEmployeeData() {
    const { myEmployee, auth } = usePage().props as any;
    const isUser = auth?.user?.role === 'user';

    // Use real employee data from database
    const employeeData = myEmployee
        ? {
              profile: {
                  nik: myEmployee.employee_id || 'N/A',
                  name: myEmployee.name || 'N/A',
                  position: myEmployee.position || 'N/A',
                  department: myEmployee.department || 'N/A',
                  status: myEmployee.employment_status || 'N/A',
                  joinDate: myEmployee.join_date || null,
                  email: myEmployee.email || 'N/A',
                  phone: myEmployee.phone || 'N/A',
                  address: myEmployee.address || 'N/A',
                  emergencyContact: {
                      name: myEmployee.emergency_contact_name || 'N/A',
                      relationship: 'Emergency Contact',
                      phone: myEmployee.emergency_contact_phone || 'N/A',
                  },
              },
              education: [
                  // For now, we'll show a placeholder since education data isn't in the Employee model
                  // In a real system, you'd have a separate education table
                  {
                      id: 1,
                      type: 'formal',
                      level: 'Bachelor Degree',
                      institution: 'Universitas Indonesia',
                      field: 'Computer Science',
                      startYear: '2019',
                      endYear: '2023',
                      gpa: '3.85',
                      certificate: 'Bachelor of Computer Science',
                  },
              ],
              jobHistory: [
                  {
                      id: 1,
                      position: myEmployee.position || 'N/A',
                      department: myEmployee.department || 'N/A',
                      startDate: myEmployee.join_date || null,
                      endDate: null,
                      status: 'Current',
                      reason: 'Current position',
                      salary: myEmployee.basic_salary ? `Rp ${Number(myEmployee.basic_salary).toLocaleString('id-ID')}` : 'N/A',
                      supervisor: myEmployee.supervisor_id ? 'Supervisor' : 'N/A',
                  },
              ],
              documents: [
                  {
                      id: 1,
                      type: 'KTP',
                      number: myEmployee.ktp_number || 'N/A',
                      issueDate: null,
                      expiryDate: null,
                      status: myEmployee.ktp_number ? 'Valid' : 'Not Provided',
                      fileUrl: null,
                      description: 'Electronic Identity Card',
                  },
                  {
                      id: 2,
                      type: 'NPWP',
                      number: myEmployee.npwp_number || 'N/A',
                      issueDate: null,
                      expiryDate: null,
                      status: myEmployee.npwp_number ? 'Valid' : 'Not Provided',
                      fileUrl: null,
                      description: 'Tax Identification Number',
                  },
                  {
                      id: 3,
                      type: 'STR',
                      number: myEmployee.str_number || 'N/A',
                      issueDate: null,
                      expiryDate: null,
                      status: myEmployee.str_number ? 'Valid' : 'Not Provided',
                      fileUrl: null,
                      description: 'Professional Registration Certificate',
                      category: 'Medical Staff',
                  },
                  {
                      id: 4,
                      type: 'BPJS Kesehatan',
                      number: myEmployee.bpjs_kesehatan_number || 'N/A',
                      issueDate: null,
                      expiryDate: null,
                      status: myEmployee.bpjs_kesehatan_number ? 'Valid' : 'Not Provided',
                      fileUrl: null,
                      description: 'BPJS Health Insurance',
                  },
                  {
                      id: 5,
                      type: 'BPJS Ketenagakerjaan',
                      number: myEmployee.bpjs_ketenagakerjaan_number || 'N/A',
                      issueDate: null,
                      expiryDate: null,
                      status: myEmployee.bpjs_ketenagakerjaan_number ? 'Valid' : 'Not Provided',
                      fileUrl: null,
                      description: 'BPJS Employment Insurance',
                  },
              ],
          }
        : null;

    const getEducationTypeLabel = (type: string) => {
        switch (type) {
            case 'formal':
                return 'Formal Education';
            case 'certification':
                return 'Professional Certification';
            case 'training':
                return 'Training & Development';
            default:
                return type;
        }
    };

    const getEducationTypeColor = (type: string) => {
        switch (type) {
            case 'formal':
                return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
            case 'certification':
                return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
            case 'training':
                return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400';
            default:
                return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const getJobStatusColor = (status: string) => {
        switch (status) {
            case 'Current':
                return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
            case 'Completed':
                return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
            case 'Terminated':
                return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
            default:
                return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const getDocumentStatusColor = (status: string) => {
        switch (status) {
            case 'Valid':
                return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
            case 'Expired':
                return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
            case 'Pending':
                return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
            default:
                return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
        }
    };

    const formatDate = (dateString: string) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const breadcrumbs = [
        { name: 'Dashboard', href: '/dashboard' },
        { name: 'Data Karyawan Saya', href: '/my-employee-data' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Data Karyawan Saya - HRIS Rumah Sakit Mata" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Header */}
                    <div className="mb-8 text-center">
                        <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">Data Karyawan Saya</h1>
                        <p className="mx-auto max-w-3xl text-lg text-gray-600 dark:text-gray-400">
                            Lihat dan kelola informasi pribadi, riwayat pendidikan, pengalaman kerja, dan dokumen penting Anda
                        </p>
                    </div>

                    {/* Check if employee data exists */}
                    {!employeeData ? (
                        <div className="py-12 text-center">
                            <div className="mx-auto max-w-md">
                                <div className="mx-auto h-12 w-12 text-gray-400">
                                    <User className="h-12 w-12" />
                                </div>
                                <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">Data Karyawan Tidak Ditemukan</h3>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Data karyawan untuk akun ini tidak ditemukan. Silakan hubungi HR untuk verifikasi data.
                                </p>
                            </div>
                        </div>
                    ) : (
                        /* Main Content Grid */
                        <div className="grid gap-8 lg:grid-cols-3">
                            {/* Profile Section */}
                            <div className="lg:col-span-1">
                                <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                    <div className="mb-6 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-green-500">
                                            <User className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Profil Karyawan</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Informasi pribadi dan status kepegawaian</p>
                                        </div>
                                    </div>

                                    {/* Profile Info */}
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/20">
                                                <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">NIK</p>
                                                <p className="font-semibold text-gray-900 dark:text-white">{employeeData?.profile.nik || 'N/A'}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/20">
                                                <Briefcase className="h-4 w-4 text-green-600 dark:text-green-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">Jabatan</p>
                                                <p className="font-semibold text-gray-900 dark:text-white">
                                                    {employeeData?.profile.position || 'N/A'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/20">
                                                <Building className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">Departemen</p>
                                                <p className="font-semibold text-gray-900 dark:text-white">
                                                    {employeeData?.profile.department || 'N/A'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900/20">
                                                <Award className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                                                <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/20 dark:text-green-400">
                                                    {employeeData?.profile.status || 'N/A'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-900/20">
                                                <Calendar className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">Tanggal Bergabung</p>
                                                <p className="font-semibold text-gray-900 dark:text-white">
                                                    {employeeData?.profile.joinDate ? formatDate(employeeData.profile.joinDate) : 'N/A'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/20">
                                                <Mail className="h-4 w-4 text-red-600 dark:text-red-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                                                <p className="font-semibold text-gray-900 dark:text-white">{employeeData?.profile.email || 'N/A'}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/20">
                                                <Phone className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">Telepon</p>
                                                <p className="font-semibold text-gray-900 dark:text-white">{employeeData?.profile.phone || 'N/A'}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Education, Job History, Documents */}
                            <div className="space-y-8 lg:col-span-2">
                                {/* Education History */}
                                <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                    <div className="mb-6 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-green-500 to-emerald-500">
                                            <GraduationCap className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Riwayat Pendidikan & Sertifikasi</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                                Formal education, professional certifications, and training records
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        {employeeData?.education.map((edu) => (
                                            <div key={edu.id} className="rounded-lg border border-gray-200 p-4 dark:border-gray-600">
                                                <div className="mb-3 flex items-start justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <span
                                                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getEducationTypeColor(edu.type)}`}
                                                        >
                                                            {getEducationTypeLabel(edu.type)}
                                                        </span>
                                                        {edu.expiryDate && (
                                                            <span className="text-xs text-gray-500">Expires: {formatDate(edu.expiryDate)}</span>
                                                        )}
                                                    </div>
                                                    {edu.certificate && (
                                                        <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                                                            <Download className="h-4 w-4" />
                                                        </button>
                                                    )}
                                                </div>

                                                <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">
                                                    {edu.certificate || `${edu.level} - ${edu.field}`}
                                                </h4>

                                                <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">{edu.institution}</p>

                                                <div className="flex items-center gap-4 text-xs text-gray-500">
                                                    <span>
                                                        {edu.startYear} - {edu.endYear || 'Present'}
                                                    </span>
                                                    {edu.gpa && <span>GPA: {edu.gpa}</span>}
                                                    {edu.certificateNumber && <span>Cert #: {edu.certificateNumber}</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Job History */}
                                <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                    <div className="mb-6 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500">
                                            <Briefcase className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Riwayat Jabatan & Promosi</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Career progression and position changes</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        {employeeData?.jobHistory.map((job) => (
                                            <div key={job.id} className="rounded-lg border border-gray-200 p-4 dark:border-gray-600">
                                                <div className="mb-3 flex items-start justify-between">
                                                    <span
                                                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getJobStatusColor(job.status)}`}
                                                    >
                                                        {job.status}
                                                    </span>
                                                    <span className="text-sm text-gray-500">
                                                        {formatDate(job.startDate)} - {job.endDate ? formatDate(job.endDate) : 'Present'}
                                                    </span>
                                                </div>

                                                <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">{job.position}</h4>

                                                <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">{job.department}</p>

                                                <div className="grid grid-cols-2 gap-4 text-xs text-gray-500">
                                                    <div>
                                                        <span className="font-medium">Salary:</span> {job.salary}
                                                    </div>
                                                    <div>
                                                        <span className="font-medium">Supervisor:</span> {job.supervisor}
                                                    </div>
                                                </div>

                                                {job.reason && (
                                                    <p className="mt-2 text-xs text-gray-500">
                                                        <span className="font-medium">Reason:</span> {job.reason}
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Important Documents */}
                                <div className="rounded-2xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-slate-700 dark:bg-slate-800/70">
                                    <div className="mb-6 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-red-500">
                                            <FileText className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Dokumen Penting</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">KTP, NPWP, STR, and other official documents</p>
                                        </div>
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2">
                                        {employeeData?.documents.map((doc) => (
                                            <div key={doc.id} className="rounded-lg border border-gray-200 p-4 dark:border-gray-600">
                                                <div className="mb-3 flex items-start justify-between">
                                                    <span
                                                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getDocumentStatusColor(doc.status)}`}
                                                    >
                                                        {doc.status}
                                                    </span>
                                                    <div className="flex gap-2">
                                                        <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                                                            <Eye className="h-4 w-4" />
                                                        </button>
                                                        <button className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300">
                                                            <Download className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </div>

                                                <h4 className="mb-2 font-semibold text-gray-900 dark:text-white">{doc.type}</h4>

                                                <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">{doc.description}</p>

                                                <div className="space-y-1 text-xs text-gray-500">
                                                    <div>
                                                        <span className="font-medium">Number:</span> {doc.number}
                                                    </div>
                                                    <div>
                                                        <span className="font-medium">Issue Date:</span> {formatDate(doc.issueDate)}
                                                    </div>
                                                    {doc.expiryDate && (
                                                        <div>
                                                            <span className="font-medium">Expiry Date:</span> {formatDate(doc.expiryDate)}
                                                        </div>
                                                    )}
                                                    {doc.category && (
                                                        <div>
                                                            <span className="font-medium">Category:</span> {doc.category}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}












