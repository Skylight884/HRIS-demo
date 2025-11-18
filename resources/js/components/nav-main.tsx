import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';

interface NavMainProps {
    items: NavItem[];
    currentPath?: string;
}

export function NavMain({ items, currentPath }: NavMainProps) {
    return (
        <SidebarMenu className="sidebar-menu">
            {items.map((item) => (
                <SidebarMenuItem key={item.href} className={`sidebar-menu-item${currentPath === item.href ? 'active' : ''}`}>
                    <SidebarMenuButton asChild>
                        <Link href={item.href} aria-current={currentPath === item.href ? 'page' : undefined} prefetch>
                            {item.icon && <item.icon className="mr-3 h-5 w-5" />}
                            <span>{item.title}</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
    );
}
