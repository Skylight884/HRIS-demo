import { Breadcrumbs } from '@/components/breadcrumbs';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useI18n } from '@/i18n';
import { type BreadcrumbItem as BreadcrumbItemType } from '@/types';
import { router } from '@inertiajs/react';
import { Bell, Mail, Moon, Search, Settings, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItemType[] }) {
    const { t } = useI18n();
    const [searchQuery, setSearchQuery] = useState('');
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showMessages, setShowMessages] = useState(false);
    const [showSettings, setShowSettings] = useState(false);

    const notificationsRef = useRef<HTMLDivElement>(null);
    const messagesRef = useRef<HTMLDivElement>(null);
    const settingsRef = useRef<HTMLDivElement>(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
                setShowNotifications(false);
            }
            if (messagesRef.current && !messagesRef.current.contains(event.target as Node)) {
                setShowMessages(false);
            }
            if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
                setShowSettings(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Initialize theme from localStorage or prefers-color-scheme
    useEffect(() => {
        const root = document.documentElement;
        const saved = localStorage.getItem('theme');
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        const shouldBeDark = saved ? saved === 'dark' : prefersDark;
        if (shouldBeDark) {
            root.classList.add('dark');
            setIsDarkMode(true);
        }
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            // TODO: Implement actual search functionality
        }
    };

    const toggleDarkMode = () => {
        const root = document.documentElement;
        root.classList.add('no-transitions');
        // Extend the window to cover repaints from gradients/blur
        window.setTimeout(() => root.classList.remove('no-transitions'), 600);

        const next = !isDarkMode;
        setIsDarkMode(next);
        root.classList.toggle('dark', next);
        localStorage.setItem('theme', next ? 'dark' : 'light');
    };

    const notifications = [
        { id: 1, title: 'New leave request', message: 'Sarah Johnson submitted a leave request', time: '2 min ago' },
        { id: 2, title: 'Meeting reminder', message: 'Team meeting in 30 minutes', time: '15 min ago' },
        { id: 3, title: 'System update', message: 'HRIS system will be updated tonight', time: '1 hour ago' },
    ];

    const messages = [
        { id: 1, from: 'John Doe', subject: 'Project Update', preview: 'The project is on track...', time: '5 min ago' },
        { id: 2, from: 'Jane Smith', subject: 'Meeting Notes', preview: 'Here are the notes from...', time: '1 hour ago' },
    ];

    return (
        <header className="relative z-50 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-sidebar-border/50 px-6 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Breadcrumbs breadcrumbs={breadcrumbs} />
            </div>
            <div className="flex items-center gap-3">
                {/* Search Bar */}
                <form onSubmit={handleSearch} className="relative hidden sm:block">
                    <Search className="pointer-events-none absolute top-1/2 left-2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder={t('app.search.placeholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-48 rounded-lg border border-gray-200 bg-white/80 py-1.5 pr-3 pl-8 text-xs text-gray-700 shadow-sm backdrop-blur-sm placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-700 dark:bg-gray-900/50 dark:text-gray-100"
                    />
                </form>

                {/* Notifications */}
                <div className="relative" ref={notificationsRef}>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowNotifications(!showNotifications);
                            setShowMessages(false);
                            setShowSettings(false);
                        }}
                        className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                    >
                        <Bell className="h-5 w-5" />
                        {notifications.length > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                                {notifications.length}
                            </span>
                        )}
                    </button>
                    {showNotifications && (
                        <div className="absolute top-12 right-0 z-50 w-80 rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
                            <div className="border-b border-gray-200 p-4 dark:border-gray-700">
                                <h3 className="font-semibold text-gray-900 dark:text-white">{t('app.notifications')}</h3>
                            </div>
                            <div className="max-h-64 overflow-y-auto">
                                {notifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className="cursor-pointer border-b border-gray-100 p-4 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
                                        onClick={() => {
                                            setShowNotifications(false);
                                        }}
                                    >
                                        <h4 className="text-sm font-medium text-gray-900 dark:text-white">{notification.title}</h4>
                                        <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">{notification.message}</p>
                                        <span className="mt-1 text-xs text-gray-400">{notification.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Messages */}
                <div className="relative" ref={messagesRef}>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowMessages(!showMessages);
                            setShowNotifications(false);
                            setShowSettings(false);
                        }}
                        className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                    >
                        <Mail className="h-5 w-5" />
                        {messages.length > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-500 text-xs text-white">
                                {messages.length}
                            </span>
                        )}
                    </button>
                    {showMessages && (
                        <div className="absolute top-12 right-0 z-50 w-80 rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
                            <div className="border-b border-gray-200 p-4 dark:border-gray-700">
                                <h3 className="font-semibold text-gray-900 dark:text-white">{t('app.messages')}</h3>
                            </div>
                            <div className="max-h-64 overflow-y-auto">
                                {messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className="cursor-pointer border-b border-gray-100 p-4 hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-700"
                                        onClick={() => {
                                            setShowMessages(false);
                                        }}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <h4 className="text-sm font-medium text-gray-900 dark:text-white">{message.from}</h4>
                                                <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">{message.subject}</p>
                                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{message.preview}</p>
                                            </div>
                                            <span className="text-xs text-gray-400">{message.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Dark Mode Toggle */}
                <button
                    onClick={() => {
                        toggleDarkMode();
                    }}
                    className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                    {isDarkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                </button>

                {/* Settings */}
                <div className="relative" ref={settingsRef}>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowSettings(!showSettings);
                            setShowNotifications(false);
                            setShowMessages(false);
                        }}
                        className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
                    >
                        <Settings className="h-5 w-5" />
                    </button>
                    {showSettings && (
                        <div className="absolute top-12 right-0 z-50 w-64 rounded-lg border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800">
                            <div className="border-b border-gray-200 p-4 dark:border-gray-700">
                                <h3 className="font-semibold text-gray-900 dark:text-white">{t('app.settings')}</h3>
                            </div>
                            <div className="p-2">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setShowSettings(false);
                                        router.visit('/settings/profile');
                                    }}
                                    className="w-full rounded px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    {t('settings.profile')}
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setShowSettings(false);
                                        router.visit('/settings/password');
                                    }}
                                    className="w-full rounded px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    {t('settings.account')}
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setShowSettings(false);
                                        router.visit('/preferences');
                                    }}
                                    className="w-full rounded px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    {t('settings.preferences')}
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setShowSettings(false);
                                        router.visit('/help-support');
                                    }}
                                    className="w-full rounded px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    {t('settings.help')}
                                </button>
                                <hr className="my-2 border-gray-200 dark:border-gray-600" />
                                <button
                                    onClick={async (e) => {
                                        e.stopPropagation();
                                        setShowSettings(false);
                                        try {
                                            await fetch('/logout', {
                                                method: 'POST',
                                                headers: {
                                                    'X-Requested-With': 'XMLHttpRequest',
                                                    'X-CSRF-TOKEN':
                                                        (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || '',
                                                },
                                            });
                                        } catch {}
                                        router.visit('/login');
                                    }}
                                    className="w-full rounded px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                                >
                                    Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
