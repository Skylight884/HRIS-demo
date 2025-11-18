import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Locale = 'en' | 'id' | 'ms';

type Messages = Record<string, string>;

const dictionaries: Record<Locale, Messages> = {
    en: {
        // Menus
        'menu.dashboard': 'Dashboard',
        'menu.employees': 'Employee Data',
        'menu.my_data': 'My Employee Data',
        'menu.attendance': 'Attendance',
        'menu.my_attendance': 'My Attendance',
        'menu.tasks': 'Task Management',
        'menu.my_tasks': 'My Tasks',
        'menu.assigned_by_me': 'Assigned by Me',
        'menu.department_tasks': 'Department Tasks',
        'menu.all_tasks': 'All Tasks',
        'menu.assign_new_task': 'Assign New Task',
        'menu.add_personal_task': 'Add Personal Task',
        'menu.task_templates': 'Task Templates',
        'menu.task_calendar': 'Task Calendar',
        'menu.reports': 'Reports',
        'menu.leave': 'Leave & Permissions',
        'menu.business_trips': 'Business Trips',
        'menu.leave_department': 'Department View',
        'menu.leave_manager': 'Manager View',
        'menu.performance': 'Performance',
        'menu.kpi': 'KPI',
        'menu.sasaran_mutu': 'Quality Targets',
        'menu.recruitment': 'Recruitment & Selection',
        'menu.manager_request': 'Manager Request',
        'menu.training': 'Training & Development',
        'menu.contracts': 'Contract Management',
        'menu.organization': 'Organization & Structure',
        'menu.benefits': 'Benefits',
        'menu.announcements': 'Announcements & Memos',
        'menu.notifications': 'Notifications',
        'menu.social': 'Social Platform',
        'menu.assets': 'Assets',
        'menu.my_leave': 'My Leave & Permissions',
        'app.search.placeholder': 'Search employees, requests...',
        'app.notifications': 'Notifications',
        'app.messages': 'Messages',
        'app.settings': 'Settings',
        'app.dark': 'Dark',
        'app.light': 'Light',
        'settings.profile': 'Profile Settings',
        'settings.account': 'Account Settings',
        'settings.preferences': 'Preferences',
        'settings.help': 'Help & Support',
        'preferences.title': 'Preferences',
        'preferences.theme': 'Theme',
        'preferences.language': 'Language',
        'preferences.density': 'Density',
        'preferences.notifications': 'Notifications',
        'preferences.dateTime': 'Date & Time',
        'preferences.startup': 'Startup',
        'preferences.accessibility': 'Accessibility',
        'help.title': 'Help & Support',
    },
    id: {
        // Menus
        'menu.dashboard': 'Dashboard',
        'menu.employees': 'Data Karyawan',
        'menu.my_data': 'Data Karyawan Saya',
        'menu.attendance': 'Absensi & Kehadiran',
        'menu.my_attendance': 'Absensi Saya',
        'menu.tasks': 'Manajemen Tugas',
        'menu.my_tasks': 'Tugas Saya',
        'menu.assigned_by_me': 'Ditugaskan oleh Saya',
        'menu.department_tasks': 'Tugas Departemen',
        'menu.all_tasks': 'Semua Tugas',
        'menu.assign_new_task': 'Tugaskan Tugas Baru',
        'menu.add_personal_task': 'Tambah Tugas Pribadi',
        'menu.task_templates': 'Template Tugas',
        'menu.task_calendar': 'Kalender Tugas',
        'menu.reports': 'Laporan',
        'menu.leave': 'Cuti & Izin',
        'menu.business_trips': 'Perjalanan Dinas',
        'menu.leave_department': 'Tampilan Departemen',
        'menu.leave_manager': 'Tampilan Manajer',
        'menu.performance': 'Penilaian Kinerja',
        'menu.kpi': 'KPI',
        'menu.sasaran_mutu': 'Sasaran Mutu',
        'menu.recruitment': 'Rekrutmen & Seleksi',
        'menu.manager_request': 'Permintaan Manajer',
        'menu.training': 'Pelatihan & Pengembangan',
        'menu.contracts': 'Manajemen Kontrak',
        'menu.organization': 'Organisasi & Struktur',
        'menu.benefits': 'BPJS & Kesejahteraan',
        'menu.announcements': 'Pengumuman & Memo',
        'menu.notifications': 'Notifikasi',
        'menu.social': 'Platform Sosial',
        'menu.assets': 'Aset',
        'menu.my_leave': 'Cuti & Izin Saya',
        'app.search.placeholder': 'Cari karyawan, permintaan...',
        'app.notifications': 'Notifikasi',
        'app.messages': 'Pesan',
        'app.settings': 'Pengaturan',
        'app.dark': 'Gelap',
        'app.light': 'Terang',
        'settings.profile': 'Pengaturan Profil',
        'settings.account': 'Pengaturan Akun',
        'settings.preferences': 'Preferensi',
        'settings.help': 'Bantuan & Dukungan',
        'preferences.title': 'Preferensi',
        'preferences.theme': 'Tema',
        'preferences.language': 'Bahasa',
        'preferences.density': 'Kepadatan',
        'preferences.notifications': 'Notifikasi',
        'preferences.dateTime': 'Tanggal & Waktu',
        'preferences.startup': 'Halaman Awal',
        'preferences.accessibility': 'Aksesibilitas',
        'help.title': 'Bantuan & Dukungan',
    },
    ms: {
        // Menus
        'menu.dashboard': 'Papan Pemuka',
        'menu.employees': 'Data Pekerja',
        'menu.my_data': 'Data Pekerja Saya',
        'menu.attendance': 'Kehadiran',
        'menu.my_attendance': 'Kehadiran Saya',
        'menu.tasks': 'Pengurusan Tugas',
        'menu.my_tasks': 'Tugas Saya',
        'menu.assigned_by_me': 'Ditugaskan oleh Saya',
        'menu.department_tasks': 'Tugas Jabatan',
        'menu.all_tasks': 'Semua Tugas',
        'menu.assign_new_task': 'Tugaskan Tugas Baru',
        'menu.add_personal_task': 'Tambah Tugas Peribadi',
        'menu.task_templates': 'Templat Tugas',
        'menu.task_calendar': 'Kalendar Tugas',
        'menu.reports': 'Laporan',
        'menu.leave': 'Cuti & Kebenaran',
        'menu.business_trips': 'Perjalanan Perniagaan',
        'menu.leave_department': 'Paparan Jabatan',
        'menu.leave_manager': 'Paparan Pengurus',
        'menu.performance': 'Penilaian Prestasi',
        'menu.kpi': 'KPI',
        'menu.sasaran_mutu': 'Sasaran Kualiti',
        'menu.recruitment': 'Pengambilan & Pemilihan',
        'menu.manager_request': 'Permintaan Pengurus',
        'menu.training': 'Latihan & Pembangunan',
        'menu.contracts': 'Pengurusan Kontrak',
        'menu.organization': 'Organisasi & Struktur',
        'menu.benefits': 'Manfaat',
        'menu.announcements': 'Pengumuman & Memo',
        'menu.notifications': 'Pemberitahuan',
        'menu.social': 'Platform Sosial',
        'menu.assets': 'Aset',
        'menu.my_leave': 'Cuti & Kebenaran Saya',
        'app.search.placeholder': 'Cari pekerja, permintaan...',
        'app.notifications': 'Pemberitahuan',
        'app.messages': 'Mesej',
        'app.settings': 'Tetapan',
        'app.dark': 'Gelap',
        'app.light': 'Cerah',
        'settings.profile': 'Tetapan Profil',
        'settings.account': 'Tetapan Akaun',
        'settings.preferences': 'Keutamaan',
        'settings.help': 'Bantuan & Sokongan',
        'preferences.title': 'Keutamaan',
        'preferences.theme': 'Tema',
        'preferences.language': 'Bahasa',
        'preferences.density': 'Kepadatan',
        'preferences.notifications': 'Pemberitahuan',
        'preferences.dateTime': 'Tarikh & Masa',
        'preferences.startup': 'Halaman Mula',
        'preferences.accessibility': 'Kebolehcapaian',
        'help.title': 'Bantuan & Sokongan',
    },
};

type I18nContextType = {
    locale: Locale;
    t: (key: string) => string;
    setLocale: (locale: Locale) => void;
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>(() => (localStorage.getItem('pref_language') as Locale) || 'en');

    useEffect(() => {
        localStorage.setItem('pref_language', locale);
        // Set on html for CSS hooks if needed
        document.documentElement.lang = locale;
    }, [locale]);

    const setLocale = (l: Locale) => setLocaleState(l);

    const messages = dictionaries[locale] || dictionaries.en;

    const t = useMemo(() => {
        return (key: string) => messages[key] ?? key;
    }, [messages]);

    const value = useMemo(() => ({ locale, t, setLocale }), [locale, t]);
    return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
    const ctx = useContext(I18nContext);
    if (!ctx) throw new Error('useI18n must be used within I18nProvider');
    return ctx;
}