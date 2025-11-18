import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { Settings } from 'lucide-react';
import { type PropsWithChildren } from 'react';

const sidebarNavItems: NavItem[] = [
    {
        title: 'Profile',
        href: '/settings/profile',
        icon: null,
    },
    {
        title: 'Password',
        href: '/settings/password',
        icon: null,
    },
    {
        title: 'Appearance',
        href: '/settings/appearance',
        icon: null,
    },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    // When server-side rendering, we only render the layout on the client...
    if (typeof window === 'undefined') {
        return null;
    }

    const currentPath = window.location.pathname;

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100">
            {/* Header */}
            <div className="border-b border-white/20 bg-white/80 backdrop-blur-sm">
                <div className="px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">Pengaturan</h1>
                            <p className="text-gray-600">Kelola profil dan pengaturan akun Anda</p>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 text-white">
                                <Settings className="h-5 w-5" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6">
                <div className="flex flex-col space-y-8 lg:flex-row lg:space-y-0 lg:space-x-12">
                    <aside className="w-full max-w-xl lg:w-64">
                        <Card className="border-0 bg-white/80 shadow-lg backdrop-blur-sm">
                            <CardContent className="p-6">
                                <h3 className="mb-4 text-lg font-semibold text-gray-800">Menu Pengaturan</h3>
                                <nav className="flex flex-col space-y-2">
                                    {sidebarNavItems.map((item, index) => (
                                        <Button
                                            key={`${item.href}-${index}`}
                                            size="sm"
                                            variant="ghost"
                                            asChild
                                            className={cn('w-full justify-start transition-all duration-200', {
                                                'bg-gradient-to-r from-blue-500 to-green-500 text-white hover:from-blue-600 hover:to-green-600':
                                                    currentPath === item.href,
                                                'text-gray-700 hover:bg-blue-50 hover:text-blue-700': currentPath !== item.href,
                                            })}
                                        >
                                            <Link href={item.href} prefetch>
                                                {item.title}
                                            </Link>
                                        </Button>
                                    ))}
                                </nav>
                            </CardContent>
                        </Card>
                    </aside>

                    <Separator className="my-6 md:hidden" />

                    <div className="flex-1">
                        <Card className="border-0 bg-white/80 shadow-lg backdrop-blur-sm">
                            <CardContent className="p-6">
                                <section className="max-w-2xl space-y-8">{children}</section>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
