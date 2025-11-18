# HRIS Rumah Sakit Mata

Sistem Informasi Sumber Daya Manusia (HRIS) untuk Rumah Sakit Mata - Web-based application built with Laravel and React.

## 🏥 Fitur Utama

### 1. **Dashboard**

- Ringkasan data karyawan
- Statistik absensi, cuti, kinerja
- Notifikasi penting (ulang tahun, kontrak habis, dll.)

### 2. **Data Karyawan**

- Profil lengkap karyawan
- Riwayat pendidikan & sertifikasi
- Riwayat jabatan/promosi
- Dokumen penting (KTP, NPWP, STR tenaga medis)

### 3. **Absensi & Kehadiran**

- Catatan absensi harian
- Rekap bulanan
- Lembur
- Integrasi fingerprint/QR scan (jika ada)

### 4. **Cuti & Izin**

- Pengajuan cuti online
- Approval atasan
- Tracking sisa cuti
- Izin sakit, izin mendadak

### 5. **Penilaian Kinerja**

- Target & KPI
- Review periodik
- Feedback atasan

### 6. **Rekrutmen & Seleksi**

- Lowongan internal
- Manajemen lamaran masuk
- Status proses rekrutmen
- Data kandidat

### 7. **Pelatihan & Pengembangan**

- Jadwal training/sertifikasi
- Daftar peserta
- Hasil evaluasi training

### 8. **Manajemen Kontrak**

- Data kontrak kerja
- Reminder perpanjangan kontrak
- Status PKWT, PKWTT

### 9. **Organisasi & Struktur**

- Struktur organisasi (bagan)
- Info unit/departemen
- Relasi antar posisi

### 10. **BPJS & Kesejahteraan**

- Data kepesertaan BPJS
- Program kesejahteraan karyawan
- Asuransi tambahan

### 11. **Pengumuman & Internal Memo**

- Informasi resmi dari HR
- Event internal RS
- Kebijakan baru

### 12. **Pengajuan Perjalanan Dinas** ✅

- Form pengajuan perjalanan dinas
- Approval atasan
- Estimasi biaya & reimburse
- Tracking status perjalanan

### 13. **User Management & Hak Akses**

- Role-based access (HRD, Atasan, Karyawan)
- Pengaturan akun & reset password

## 🛠️ Teknologi

- **Backend**: Laravel 11
- **Frontend**: React + TypeScript
- **UI Framework**: Shadcn/ui
- **Database**: MySQL/PostgreSQL
- **Authentication**: Laravel Breeze

## 📋 Menu HRIS

1. **Dashboard** - `/dashboard`
2. **Data Karyawan** - `/employees`
3. **Absensi & Kehadiran** - `/attendance`
4. **Cuti & Izin** - `/leave-requests`
5. **Penilaian Kinerja** - `/performance`
6. **Rekrutmen & Seleksi** - `/recruitment`
7. **Pelatihan & Pengembangan** - `/training`
8. **Manajemen Kontrak** - `/contracts`
9. **Organisasi & Struktur** - `/organization`
10. **BPJS & Kesejahteraan** - `/benefits`
11. **Pengumuman & Memo** - `/announcements`
12. **Perjalanan Dinas** - `/business-trips`
13. **User Management** - `/users`

## 🚀 Instalasi

### Prerequisites

- PHP 8.2+
- Composer
- Node.js 18+
- MySQL/PostgreSQL

### Setup

1. Clone repository

```bash
git clone <repository-url>
cd HRIS
```

2. Install dependencies

```bash
composer install
npm install
```

3. Setup environment

```bash
cp .env.example .env
php artisan key:generate
```

4. Configure database in `.env`

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=hris_rsmata
DB_USERNAME=root
DB_PASSWORD=
```

5. Run migrations

```bash
php artisan migrate
```

6. Build assets

```bash
npm run build
```

7. Start development server

```bash
php artisan serve
npm run dev
```

## 📊 Database Schema

### Tables Created:

- `employees` - Data karyawan
- `attendance` - Absensi & kehadiran
- `leave_requests` - Pengajuan cuti
- `performance_evaluations` - Evaluasi kinerja
- `job_postings` - Lowongan kerja
- `training_programs` - Program pelatihan
- `business_trips` - Perjalanan dinas
- `announcements` - Pengumuman internal

## 🎨 UI/UX Features

- **Responsive Design** - Works on desktop, tablet, mobile
- **Dark/Light Mode** - Toggle appearance
- **Modern Interface** - Clean and professional design
- **Intuitive Navigation** - Easy-to-use sidebar menu
- **Real-time Updates** - Live data updates
- **Export Functionality** - PDF/Excel reports

## 🔐 Security Features

- **Role-based Access Control** - Different permissions per role
- **Authentication** - Secure login/logout
- **Data Validation** - Input validation and sanitization
- **CSRF Protection** - Cross-site request forgery protection
- **SQL Injection Prevention** - Parameterized queries

## 📈 Monitoring & Analytics

- **Dashboard Analytics** - Key performance indicators
- **Attendance Reports** - Monthly/yearly attendance statistics
- **Performance Metrics** - Employee performance tracking
- **Leave Management** - Leave balance and usage reports
- **Cost Analysis** - Business trip cost tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions, please contact the development team.

---

**HRIS Rumah Sakit Mata** - Modern HR Management System for Eye Hospital
