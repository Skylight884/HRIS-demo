import { SidebarProvider } from '@/components/ui/sidebar';
import { useEffect, useState } from 'react';

interface AppShellProps {
    children: React.ReactNode;
    variant?: 'header' | 'sidebar';
}

export function AppShell({ children, variant = 'header' }: AppShellProps) {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    // Initialize sidebar state from cookie on mount
    useEffect(() => {
        console.log('AppShell - Initializing sidebar state');
        console.log('AppShell - All cookies:', document.cookie);
        const cookies = document.cookie.split(';');
        const sidebarCookie = cookies.find((cookie) => cookie.trim().startsWith('sidebar_state='));
        console.log('AppShell - Found sidebar cookie:', sidebarCookie);
        if (sidebarCookie) {
            const value = sidebarCookie.split('=')[1];
            console.log('AppShell - Cookie value:', value);
            setSidebarOpen(value === 'true');
        } else {
            console.log('AppShell - No sidebar cookie found, using default');
        }
    }, []);

    // Debug logging to understand the sidebar state
    useEffect(() => {
        console.log('AppShell - sidebarOpen state:', sidebarOpen);
        console.log('AppShell - sidebar_state cookie:', document.cookie.includes('sidebar_state'));
    }, [sidebarOpen]);

    if (variant === 'header') {
        return <div className="flex min-h-screen w-full flex-col">{children}</div>;
    }

    return (
        <SidebarProvider defaultOpen={sidebarOpen} open={sidebarOpen} onOpenChange={setSidebarOpen}>
            {children}
        </SidebarProvider>
    );
}
