import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { useI18n } from '@/i18n';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    BarChart3,
    Bell,
    Briefcase,
    Building,
    Calendar,
    CheckSquare2,
    ChevronDown,
    Clock,
    CreditCard,
    FileText,
    FolderOpen,
    GraduationCap,
    Heart,
    LayoutGrid,
    Megaphone,
    Plane,
    Plus,
    Settings,
    Target,
    TrendingUp,
    User,
    UserPlus,
    Users,
} from 'lucide-react';
import { useState } from 'react';
import AppLogo from './app-logo';

// Define menu items for different roles
const adminMenuItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Data Karyawan',
        href: '/employees',
        icon: Users,
        children: [
            {
                title: 'Assets View',
                href: '/employees/assets',
                icon: FolderOpen,
            },
        ],
    },
    {
        title: 'Asset Requests',
        href: '/asset-requests',
        icon: FileText,
    },
    {
        title: 'Absensi & Kehadiran',
        href: '/my-attendance',
        icon: Clock,
    },
    {
        title: 'Task Management',
        href: '/tasks',
        icon: CheckSquare2,
        children: [
            {
                title: 'My Tasks',
                href: '/tasks/my',
                icon: User,
            },
            {
                title: 'Assigned by Me',
                href: '/tasks/assigned',
                icon: Users,
            },
            {
                title: 'Department Tasks',
                href: '/tasks/department',
                icon: Building,
            },
            {
                title: 'All Tasks',
                href: '/tasks/all',
                icon: Target,
            },
            {
                title: 'Assign New Task', // Changed from generic "Create"
                href: '/tasks/create',
                icon: Plus,
            },
            {
                title: 'Add Personal Task', // Added for self-creation
                href: '/tasks/create/self',
                icon: User,
            },
            {
                title: 'Task Templates',
                href: '/tasks/templates',
                icon: FileText,
            },
            {
                title: 'Task Calendar',
                href: '/tasks/calendar',
                icon: Calendar,
            },
            {
                title: 'Reports',
                href: '/tasks/reports',
                icon: BarChart3,
            },
            {
                title: 'Notifications',
                href: '/tasks/notifications',
                icon: Bell,
            },
        ],
    },
    {
        title: 'Cuti & Izin',
        href: '/leave-requests',
        icon: Calendar,
        children: [
            {
                title: 'Perjalanan Dinas',
                href: '/business-trips',
                icon: Plane,
            },
            {
                title: 'Department View',
                href: '/leave-requests/department',
                icon: Building,
            },
            {
                title: 'Manager View',
                href: '/leave-requests/manager',
                icon: Briefcase,
            },
        ],
    },
    {
        title: 'Penilaian Kinerja',
        href: '/performance',
        icon: TrendingUp,
        children: [
            {
                title: 'KPI',
                href: '/performance',
                icon: TrendingUp,
            },
            {
                title: 'Sasaran Mutu',
                href: '/performance/sasaran-mutu',
                icon: Target,
            },
        ],
    },
    {
        title: 'Rekrutmen & Seleksi',
        href: '/recruitment',
        icon: UserPlus,
        children: [
            {
                title: 'Manager Request',
                href: '/manager-requests',
                icon: Briefcase,
            },
        ],
    },
    {
        title: 'Pelatihan & Pengembangan',
        href: '/training',
        icon: GraduationCap,
    },
    {
        title: 'Manajemen Kontrak',
        href: '/contracts',
        icon: FileText,
    },
    {
        title: 'Organisasi & Struktur',
        href: '/organization',
        icon: Building,
    },
    {
        title: 'BPJS & Kesejahteraan',
        href: '/benefits',
        icon: Heart,
    },
    {
        title: 'Pengumuman & Memo',
        href: '/announcements',
        icon: Megaphone,
        children: [
            {
                title: 'Notification',
                href: '/notifications',
                icon: Bell,
            },
        ],
    },
    {
        title: 'Social Platform',
        href: '/social',
        icon: Users,
    },
];

const hrManagerMenuItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Data Karyawan',
        href: '/employees',
        icon: Users,
        children: [
            {
                title: 'Assets View',
                href: '/employees/assets',
                icon: FolderOpen,
            },
        ],
    },
    {
        title: 'Asset Requests',
        href: '/asset-requests',
        icon: FileText,
    },
    {
        title: 'Absensi & Kehadiran',
        href: '/my-attendance',
        icon: Clock,
    },
    {
        title: 'Task Management',
        href: '/tasks',
        icon: CheckSquare2,
        children: [
            {
                title: 'My Tasks',
                href: '/tasks/my',
                icon: User,
            },
            {
                title: 'Assigned by Me',
                href: '/tasks/assigned',
                icon: Users,
            },
            {
                title: 'Department Tasks',
                href: '/tasks/department',
                icon: Building,
            },
            {
                title: 'All Tasks',
                href: '/tasks/all',
                icon: Target,
            },
            {
                title: 'Assign New Task', // Changed from generic "Create"
                href: '/tasks/create',
                icon: Plus,
            },
            {
                title: 'Add Personal Task', // Added for self-creation
                href: '/tasks/create/self',
                icon: User,
            },
            {
                title: 'Task Templates',
                href: '/tasks/templates',
                icon: FileText,
            },
            {
                title: 'Task Calendar',
                href: '/tasks/calendar',
                icon: Calendar,
            },
            {
                title: 'Reports',
                href: '/tasks/reports',
                icon: BarChart3,
            },
            {
                title: 'Notifications',
                href: '/tasks/notifications',
                icon: Bell,
            },
        ],
    },
    {
        title: 'Cuti & Izin',
        href: '/leave-requests',
        icon: Calendar,
        children: [
            {
                title: 'Perjalanan Dinas',
                href: '/business-trips',
                icon: Plane,
            },
            {
                title: 'Department View',
                href: '/leave-requests/department',
                icon: Building,
            },
            {
                title: 'Manager View',
                href: '/leave-requests/manager',
                icon: Briefcase,
            },
        ],
    },
    {
        title: 'Penilaian Kinerja',
        href: '/performance',
        icon: TrendingUp,
        children: [
            {
                title: 'KPI',
                href: '/performance',
                icon: TrendingUp,
            },
            {
                title: 'Sasaran Mutu',
                href: '/performance/sasaran-mutu',
                icon: Target,
            },
        ],
    },
    {
        title: 'Rekrutmen & Seleksi',
        href: '/recruitment',
        icon: UserPlus,
        children: [
            {
                title: 'Manager Request',
                href: '/manager-requests',
                icon: Briefcase,
            },
        ],
    },
    {
        title: 'Pelatihan & Pengembangan',
        href: '/training',
        icon: GraduationCap,
    },
    {
        title: 'Manajemen Kontrak',
        href: '/contracts',
        icon: FileText,
    },
    {
        title: 'Organisasi & Struktur',
        href: '/organization',
        icon: Building,
    },
    {
        title: 'BPJS & Kesejahteraan',
        href: '/benefits',
        icon: Heart,
    },
    {
        title: 'Pengumuman & Memo',
        href: '/announcements',
        icon: Megaphone,
        children: [
            {
                title: 'Notification',
                href: '/notifications',
                icon: Bell,
            },
        ],
    },
    {
        title: 'Social Platform',
        href: '/social',
        icon: Users,
    },
];

const managerMenuItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Data Karyawan',
        href: '/employees',
        icon: Users,
        children: [
            {
                title: 'Assets View',
                href: '/employees/assets',
                icon: FolderOpen,
            },
        ],
    },
    {
        title: 'Asset Requests',
        href: '/asset-requests',
        icon: FileText,
    },
    {
        title: 'Absensi & Kehadiran',
        href: '/my-attendance',
        icon: Clock,
    },
    {
        title: 'Task Management',
        href: '/tasks',
        icon: CheckSquare2,
        children: [
            {
                title: 'My Tasks',
                href: '/tasks/my',
                icon: User,
            },
            {
                title: 'Assigned by Me',
                href: '/tasks/assigned',
                icon: Users,
            },
            {
                title: 'Department Tasks',
                href: '/tasks/department',
                icon: Building,
            },
            {
                title: 'Assign New Task', // Changed from generic "Create"
                href: '/tasks/create',
                icon: Plus,
            },
            {
                title: 'Add Personal Task', // Added for self-creation
                href: '/tasks/create/self',
                icon: User,
            },
        ],
    },
    {
        title: 'Cuti & Izin',
        href: '/leave-requests/department',
        icon: Calendar,
        children: [
            {
                title: 'Perjalanan Dinas',
                href: '/business-trips',
                icon: Plane,
            },
            {
                title: 'Department View',
                href: '/leave-requests/department',
                icon: Building,
            },
        ],
    },
    {
        title: 'Penilaian Kinerja',
        href: '/performance',
        icon: TrendingUp,
        children: [
            {
                title: 'KPI',
                href: '/performance',
                icon: TrendingUp,
            },
            {
                title: 'Sasaran Mutu',
                href: '/performance/sasaran-mutu',
                icon: Target,
            },
        ],
    },
    {
        title: 'Rekrutmen & Seleksi',
        href: '/recruitment',
        icon: UserPlus,
        children: [
            {
                title: 'Manager Request',
                href: '/manager-requests',
                icon: Briefcase,
            },
        ],
    },
    {
        title: 'Pelatihan & Pengembangan',
        href: '/training',
        icon: GraduationCap,
    },
    {
        title: 'Organisasi & Struktur',
        href: '/organization',
        icon: Building,
    },
    {
        title: 'Pengumuman & Memo',
        href: '/announcements',
        icon: Megaphone,
        children: [
            {
                title: 'Notification',
                href: '/notifications',
                icon: Bell,
            },
        ],
    },
    {
        title: 'Social Platform',
        href: '/social',
        icon: Users,
    },
];

const directorMenuItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Data Karyawan',
        href: '/employees',
        icon: Users,
        children: [
            {
                title: 'Assets View',
                href: '/employees/assets',
                icon: FolderOpen,
            },
        ],
    },
    {
        title: 'Asset Requests',
        href: '/asset-requests',
        icon: FileText,
    },
    {
        title: 'Absensi & Kehadiran',
        href: '/my-attendance',
        icon: Clock,
    },
    {
        title: 'Task Management',
        href: '/tasks',
        icon: CheckSquare2,
        children: [
            {
                title: 'My Tasks',
                href: '/tasks/my',
                icon: User,
            },
            {
                title: 'Assigned by Me',
                href: '/tasks/assigned',
                icon: Users,
            },
            {
                title: 'Department Tasks',
                href: '/tasks/department',
                icon: Building,
            },
            {
                title: 'All Tasks',
                href: '/tasks/all',
                icon: Target,
            },
            {
                title: 'Assign New Task', // Changed from generic "Create"
                href: '/tasks/create',
                icon: Plus,
            },
            {
                title: 'Add Personal Task', // Added for self-creation
                href: '/tasks/create/self',
                icon: User,
            },
            {
                title: 'Task Templates',
                href: '/tasks/templates',
                icon: FileText,
            },
            {
                title: 'Task Calendar',
                href: '/tasks/calendar',
                icon: Calendar,
            },
            {
                title: 'Reports',
                href: '/tasks/reports',
                icon: BarChart3,
            },
            {
                title: 'Notifications',
                href: '/tasks/notifications',
                icon: Bell,
            },
        ],
    },
    {
        title: 'Cuti & Izin',
        href: '/leave-requests',
        icon: Calendar,
        children: [
            {
                title: 'Perjalanan Dinas',
                href: '/business-trips',
                icon: Plane,
            },
            {
                title: 'Department View',
                href: '/leave-requests/department',
                icon: Building,
            },
        ],
    },
    {
        title: 'Penilaian Kinerja',
        href: '/performance',
        icon: TrendingUp,
        children: [
            {
                title: 'KPI',
                href: '/performance',
                icon: TrendingUp,
            },
            {
                title: 'Sasaran Mutu',
                href: '/performance/sasaran-mutu',
                icon: Target,
            },
        ],
    },
    {
        title: 'Rekrutmen & Seleksi',
        href: '/recruitment',
        icon: UserPlus,
        children: [
            {
                title: 'Manager Request',
                href: '/manager-requests',
                icon: Briefcase,
            },
        ],
    },
    {
        title: 'Pelatihan & Pengembangan',
        href: '/training',
        icon: GraduationCap,
    },
    {
        title: 'Manajemen Kontrak',
        href: '/contracts',
        icon: FileText,
    },
    {
        title: 'Organisasi & Struktur',
        href: '/organization',
        icon: Building,
    },
    {
        title: 'BPJS & Kesejahteraan',
        href: '/benefits',
        icon: Heart,
    },
    {
        title: 'Pengumuman & Memo',
        href: '/announcements',
        icon: Megaphone,
        children: [
            {
                title: 'Notification',
                href: '/notifications',
                icon: Bell,
            },
        ],
    },
    {
        title: 'Social Platform',
        href: '/social',
        icon: Users,
    },
];

const regularUserMenuItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Data Karyawan Saya',
        href: '/my-employee-data',
        icon: User,
        children: [
            {
                title: 'Assets View',
                href: '/assets',
                icon: FolderOpen,
            },
        ],
    },
    {
        title: 'Asset Requests',
        href: '/asset-requests',
        icon: FileText,
    },
    {
        title: 'Absensi Saya',
        href: '/my-attendance',
        icon: Clock,
    },
    {
        title: 'Task Management',
        href: '/tasks',
        icon: CheckSquare2,
        children: [
            {
                title: 'My Tasks',
                href: '/tasks/my',
                icon: User,
            },
            {
                title: 'Add Personal Task', // Added for self-creation
                href: '/tasks/create/self',
                icon: User,
            },
        ],
    },
    {
        title: 'Cuti & Izin',
        href: '/my-leave-requests',
        icon: Calendar,
        children: [
            {
                title: 'Perjalanan Dinas',
                href: '/my-business-trips',
                icon: Plane,
            },
        ],
    },
    {
        title: 'BPJS & Kesejahteraan',
        href: '/my-benefits',
        icon: Heart,
    },
    {
        title: 'Pelatihan & Pengembangan',
        href: '/my-training',
        icon: GraduationCap,
    },
    {
        title: 'Kontrak',
        href: '/contracts',
        icon: CreditCard,
    },
    {
        title: 'Penilaian Kinerja',
        href: '/performance',
        icon: TrendingUp,
        children: [
            {
                title: 'KPI',
                href: '/performance',
                icon: TrendingUp,
            },
            {
                title: 'Sasaran Mutu',
                href: '/performance/sasaran-mutu',
                icon: Target,
            },
        ],
    },
    {
        title: 'Pengumuman & Memo',
        href: '/announcements',
        icon: Megaphone,
        children: [
            {
                title: 'Notification',
                href: '/notifications',
                icon: Bell,
            },
        ],
    },
    {
        title: 'Social Platform',
        href: '/social',
        icon: Users,
    },
];

export function AppSidebar() {
    const { t } = useI18n();
    const auth = usePage().props.auth as any;
    const userRole = auth.user.role;
    const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set());

    // Role-based menu selection using the role property
    let menuItems = regularUserMenuItems;
    if (userRole === 'admin') {
        menuItems = adminMenuItems;
    } else if (userRole === 'hr') {
        menuItems = hrManagerMenuItems;
    } else if (userRole === 'manager') {
        menuItems = managerMenuItems;
    } else if (userRole === 'director') {
        menuItems = directorMenuItems;
    }

    // Filter out doctor role from certain menus
    if (userRole === 'doctor') {
        menuItems = menuItems.filter((item) => item.title !== 'Penilaian Kinerja' && item.title !== 'Kontrak');
    }

    // For managers, change the main "Cuti & Izin" link to department view
    if (userRole === 'manager') {
        menuItems = menuItems.map((item) => {
            if (item.title === 'Cuti & Izin') {
                return { ...item, href: '/leave-requests/department' } as any;
            }
            return item;
        });
    }

    const url = usePage().url;
    const currentPath = url as string;

    const toggleMenu = (menuTitle: string) => {
        setExpandedMenus((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(menuTitle)) {
                newSet.delete(menuTitle);
            } else {
                newSet.add(menuTitle);
            }
            return newSet;
        });
    };

    const renderMenuItem = (item: NavItem) => {
        const isExpanded = expandedMenus.has(item.title);
        const hasChildren = item.children && item.children.length > 0;
        // Fixed active state detection to avoid conflicts between similar paths
        const isActive = currentPath === item.href || 
            (currentPath.startsWith(item.href) && 
             item.href !== '/' && 
             // Ensure exact match for paths that could conflict
             (item.href === '/tasks/create' ? currentPath === '/tasks/create' : true));

        return (
            <SidebarMenuItem key={item.href}>
                <div className="flex w-full">
                    {/* Main Menu Link */}
                    <Link
                        href={item.href}
                        className={`group relative flex flex-1 items-center rounded-l-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 hover:scale-105 ${
                            isActive
                                ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg'
                                : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 hover:text-blue-700 dark:text-gray-300 dark:hover:bg-gradient-to-r dark:hover:from-blue-900/20 dark:hover:to-green-900/20 dark:hover:text-blue-300'
                        }`}
                    >
                        {item.icon && (
                            <item.icon
                                className={`mr-3 h-4 w-4 transition-all duration-300 ${
                                    isActive
                                        ? 'text-white'
                                        : 'text-gray-500 group-hover:text-blue-600 dark:text-gray-400 dark:group-hover:text-blue-400'
                                }`}
                            />
                        )}
                        {tMenu(item.title)}
                        {isActive && <div className="absolute right-4 h-2 w-2 rounded-full bg-white"></div>}
                    </Link>

                    {/* Dropdown Toggle Button */}
                    {hasChildren && (
                        <button
                            onClick={() => toggleMenu(item.title)}
                            className={`flex items-center justify-center rounded-r-xl px-2 transition-all duration-300 ${
                                isActive
                                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                                    : 'text-gray-500 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 hover:text-green-600 dark:text-gray-400 dark:hover:bg-gradient-to-r dark:hover:from-green-900/20 dark:hover:to-emerald-900/20 dark:hover:text-green-400'
                            }`}
                        >
                            <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                        </button>
                    )}
                </div>

                {/* Sub-menu items */}
                {hasChildren && isExpanded && (
                    <div className="mt-1 ml-4 space-y-1">
                        {item.children!.map((child) => {
                            // Fixed active state detection for child items as well
                            const isChildActive = currentPath === child.href || 
                                (currentPath.startsWith(child.href) && 
                                 child.href !== '/' && 
                                 // Ensure exact match for paths that could conflict
                                 (child.href === '/tasks/create' ? currentPath === '/tasks/create' : true));
                            return (
                                <div key={child.href} className="group/menu-item relative">
                                    <SidebarMenuButton asChild>
                                        <Link
                                            href={child.href}
                                            className={`group relative flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 hover:scale-105 ${
                                                isChildActive
                                                    ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-md'
                                                    : 'text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 hover:text-blue-700 dark:text-gray-400 dark:hover:bg-gradient-to-r dark:hover:from-blue-900/20 dark:hover:to-green-900/20 dark:hover:text-blue-300'
                                            }`}
                                        >
                                            {child.icon && (
                                                <child.icon
                                                    className={`mr-3 h-3 w-3 transition-all duration-300 ${
                                                        isChildActive
                                                            ? 'text-white'
                                                            : 'text-gray-400 group-hover:text-blue-600 dark:text-gray-500 dark:group-hover:text-blue-400'
                                                    }`}
                                                />
                                            )}
                                            {tMenu(child.title)}
                                            {isChildActive && <div className="absolute right-2 h-1.5 w-1.5 rounded-full bg-white"></div>}
                                        </Link>
                                    </SidebarMenuButton>
                                </div>
                            );
                        })}
                    </div>
                )}
            </SidebarMenuItem>
        );
    };

    const tMenu = (raw: string) => {
        // Map existing titles to keys; fallback to raw
        const map: Record<string, string> = {
            Dashboard: 'menu.dashboard',
            'Data Karyawan': 'menu.employees',
            'Data Karyawan Saya': 'menu.my_data',
            'Absensi & Kehadiran': 'menu.attendance',
            'Absensi Saya': 'menu.my_attendance',
            'Task Management': 'menu.tasks',
            'Assign New Task': 'menu.assign_new_task',
            'Add Personal Task': 'menu.add_personal_task',
            'Cuti & Izin': 'menu.leave',
            'Perjalanan Dinas': 'menu.business_trips',
            'Department View': 'menu.leave_department',
            'Manager View': 'menu.leave_manager',
            'Penilaian Kinerja': 'menu.performance',
            'KPI': 'menu.kpi',
            'Sasaran Mutu': 'menu.sasaran_mutu',
            'Rekrutmen & Seleksi': 'menu.recruitment',
            'Manager Request': 'menu.manager_request',
            'Pelatihan & Pengembangan': 'menu.training',
            'Manajemen Kontrak': 'menu.contracts',
            Kontrak: 'menu.contracts',
            'Organisasi & Struktur': 'menu.organization',
            'BPJS & Kesejahteraan': 'menu.benefits',
            'Pengumuman & Memo': 'menu.announcements',
            Notification: 'menu.notifications',
            'Social Platform': 'menu.social',
            'Assets View': 'menu.assets',
            'Cuti & Izin Saya': 'menu.my_leave',
            'My Tasks': 'menu.my_tasks',
            'Assigned by Me': 'menu.assigned_by_me',
            'Department Tasks': 'menu.department_tasks',
            'All Tasks': 'menu.all_tasks',
            'Task Templates': 'menu.task_templates',
            'Task Calendar': 'menu.task_calendar',
            Reports: 'menu.reports',
        };
        const key = map[raw];
        return key ? t(key) : raw;
    };

    return (
        <Sidebar className="border-r border-gray-200 bg-gradient-to-b from-white via-blue-50/30 to-green-50/30 dark:border-gray-800 dark:from-gray-900 dark:via-blue-900/20 dark:to-green-500/20">
            <SidebarHeader className="border-b border-gray-200 bg-gradient-to-r from-blue-500/10 to-green-500/10 dark:border-gray-700 dark:from-blue-500/20 dark:to-green-500/20">
                <div className="flex h-16 items-center px-4">
                    <div className="h-8 w-auto">
                        <AppLogo />
                    </div>
                    <div className="ml-3">
                        <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-lg font-bold text-transparent">HRIS</h1>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Rumah Sakit Mata</p>
                    </div>
                </div>
            </SidebarHeader>
            <SidebarContent className="max-h-screen overflow-y-auto px-3 py-4">
                <SidebarMenu>{menuItems.map(renderMenuItem)}</SidebarMenu>
            </SidebarContent>
            <SidebarFooter className="border-t border-gray-200 bg-gradient-to-r from-blue-500/5 to-green-500/5 dark:border-gray-700 dark:from-blue-500/10 dark:to-green-500/10">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
