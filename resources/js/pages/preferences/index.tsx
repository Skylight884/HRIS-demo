import { useI18n } from '@/i18n';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Preferences() {
    const { setLocale } = useI18n();
    const [theme, setTheme] = useState<'light' | 'dark'>(() => (document.documentElement.classList.contains('dark') ? 'dark' : 'light'));
    const [language, setLanguage] = useState<string>(() => localStorage.getItem('pref_language') || 'en');
    const [density, setDensity] = useState<string>(() => localStorage.getItem('pref_density') || 'comfortable');
    const [emailAlerts, setEmailAlerts] = useState<boolean>(() => (localStorage.getItem('pref_email') ?? '1') === '1');
    const [inAppAlerts, setInAppAlerts] = useState<boolean>(() => (localStorage.getItem('pref_inapp') ?? '1') === '1');
    const [dateFormat, setDateFormat] = useState<string>(() => localStorage.getItem('pref_datefmt') || 'DD/MM/YYYY');
    const [timeFormat, setTimeFormat] = useState<string>(() => localStorage.getItem('pref_timefmt') || '24h');
    const [startPage, setStartPage] = useState<string>(() => localStorage.getItem('pref_startpage') || '/dashboard');
    const [keyboardHints, setKeyboardHints] = useState<boolean>(() => (localStorage.getItem('pref_kbhints') ?? '1') === '1');

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('pref_language', language);
        setLocale(language as any);
    }, [language, setLocale]);

    useEffect(() => {
        localStorage.setItem('pref_density', density);
        document.documentElement.dataset.uiDensity = density;
    }, [density]);

    useEffect(() => {
        localStorage.setItem('pref_email', emailAlerts ? '1' : '0');
    }, [emailAlerts]);

    useEffect(() => {
        localStorage.setItem('pref_inapp', inAppAlerts ? '1' : '0');
    }, [inAppAlerts]);

    useEffect(() => {
        localStorage.setItem('pref_datefmt', dateFormat);
    }, [dateFormat]);

    useEffect(() => {
        localStorage.setItem('pref_timefmt', timeFormat);
    }, [timeFormat]);

    useEffect(() => {
        localStorage.setItem('pref_startpage', startPage);
    }, [startPage]);

    useEffect(() => {
        localStorage.setItem('pref_kbhints', keyboardHints ? '1' : '0');
        document.documentElement.dataset.kbHints = keyboardHints ? 'on' : 'off';
    }, [keyboardHints]);

    return (
        <AppLayout breadcrumbs={[{ title: 'Preferences', href: '/preferences' }]}>
            <Head title="Preferences" />
            <div className="p-6">
                <h1 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Preferences</h1>
                <div className="grid gap-4 md:grid-cols-2">
                    {/* Theme */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Theme</h2>
                        <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">Choose app theme</p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setTheme('light')}
                                className={`rounded-lg border px-3 py-1 text-sm dark:border-gray-600 ${theme === 'light' ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-200'}`}
                            >
                                Light
                            </button>
                            <button
                                onClick={() => setTheme('dark')}
                                className={`rounded-lg border px-3 py-1 text-sm dark:border-gray-600 ${theme === 'dark' ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-200'}`}
                            >
                                Dark
                            </button>
                        </div>
                    </div>

                    {/* Language */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Language</h2>
                        <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">Select display language</p>
                        <select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="w-full rounded-lg border border-gray-200 bg-white p-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                        >
                            <option value="en">English</option>
                            <option value="id">Bahasa Indonesia</option>
                            <option value="ms">Bahasa Melayu</option>
                        </select>
                    </div>

                    {/* Density */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Density</h2>
                        <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">Control spacing of UI elements</p>
                        <div className="flex gap-2">
                            {['compact', 'comfortable', 'spacious'].map((d) => (
                                <button
                                    key={d}
                                    onClick={() => setDensity(d)}
                                    className={`rounded-lg border px-3 py-1 text-sm capitalize dark:border-gray-600 ${density === d ? 'bg-blue-600 text-white' : 'text-gray-700 dark:text-gray-200'}`}
                                >
                                    {d}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Notifications */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Notifications</h2>
                        <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">Email and in-app notifications</p>
                        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
                            <input type="checkbox" checked={emailAlerts} onChange={(e) => setEmailAlerts(e.target.checked)} className="h-4 w-4" />{' '}
                            Email alerts
                        </label>
                        <label className="mt-2 flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
                            <input type="checkbox" checked={inAppAlerts} onChange={(e) => setInAppAlerts(e.target.checked)} className="h-4 w-4" />{' '}
                            In-app alerts
                        </label>
                    </div>

                    {/* Date & Time */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Date & Time</h2>
                        <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">Choose how dates and times are displayed</p>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-xs font-medium text-gray-500 dark:text-gray-400">Date format</label>
                                <select
                                    value={dateFormat}
                                    onChange={(e) => setDateFormat(e.target.value)}
                                    className="w-full rounded-lg border border-gray-200 bg-white p-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                                >
                                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                                </select>
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-gray-500 dark:text-gray-400">Time format</label>
                                <select
                                    value={timeFormat}
                                    onChange={(e) => setTimeFormat(e.target.value)}
                                    className="w-full rounded-lg border border-gray-200 bg-white p-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                                >
                                    <option value="24h">24-hour</option>
                                    <option value="12h">12-hour</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Startup */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Startup</h2>
                        <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">Select your default start page</p>
                        <select
                            value={startPage}
                            onChange={(e) => setStartPage(e.target.value)}
                            className="w-full rounded-lg border border-gray-200 bg-white p-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                        >
                            <option value="/dashboard">Dashboard</option>
                            <option value="/attendance">Attendance</option>
                            <option value="/employees">Employee Data</option>
                            <option value="/leave-requests/department">Cuti & Izin</option>
                        </select>
                    </div>

                    {/* Accessibility */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Accessibility</h2>
                        <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">Improve usability and keyboard navigation</p>
                        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
                            <input type="checkbox" checked={keyboardHints} onChange={(e) => setKeyboardHints(e.target.checked)} className="h-4 w-4" />{' '}
                            Show keyboard shortcuts hints
                        </label>
                    </div>

                    {/* Data Export */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 md:col-span-2 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Data Export</h2>
                        <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">Download your personal data (JSON)</p>
                        <button
                            onClick={() => {
                                const data = {
                                    theme,
                                    language,
                                    density,
                                    emailAlerts,
                                    inAppAlerts,
                                    dateFormat,
                                    timeFormat,
                                    startPage,
                                    keyboardHints,
                                };
                                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                                const url = URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = 'preferences.json';
                                document.body.appendChild(a);
                                a.click();
                                a.remove();
                                URL.revokeObjectURL(url);
                            }}
                            className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Export Preferences
                        </button>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
