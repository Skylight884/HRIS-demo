import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useInitials } from '@/hooks/use-initials';
import { type User } from '@/types';
import { Crown, Shield, User as UserIcon } from 'lucide-react';

export function UserInfo({ user, showEmail = false }: { user: User; showEmail?: boolean }) {
    const getInitials = useInitials();

    // Provide fallback values for user data
    const userName = user?.name || user?.email?.split('@')[0] || 'User';
    const userEmail = user?.email || '';
    const userRole = user?.role || 'user';

    // Determine user role based on role property
    const getUserRole = (role: string) => {
        if (role === 'admin')
            return { role: 'Admin', color: 'border-blue-200 bg-blue-100 text-blue-800 dark:bg-blue-700 dark:text-white', icon: Crown };
        if (role === 'director')
            return { role: 'Director', color: 'border-green-200 bg-green-100 text-green-800 dark:bg-green-700 dark:text-white', icon: Shield };
        if (role === 'hr')
            return { role: 'HR Manager', color: 'border-blue-200 bg-blue-100 text-blue-800 dark:bg-blue-700 dark:text-white', icon: Shield };
        if (role === 'manager')
            return { role: 'Manager', color: 'border-blue-200 bg-blue-100 text-blue-800 dark:bg-blue-700 dark:text-white', icon: Shield };
        // User: blue/green background, white text in dark mode
        return {
            role: 'User',
            color: 'border-gray-200 bg-gray-100 text-gray-800 dark:bg-blue-600 dark:text-white dark:border-blue-400',
            icon: UserIcon,
        };
    };

    const roleInfo = getUserRole(userRole);

    return (
        <>
            <Avatar className="h-8 w-8 overflow-hidden rounded-full">
                <AvatarImage src={user?.avatar} alt={userName} />
                <AvatarFallback className="rounded-lg bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                    {getInitials(userName)}
                </AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{userName}</span>
                {showEmail && <span className="truncate text-xs text-muted-foreground">{userEmail}</span>}
                <div className="mt-1">
                    <Badge className={`${roleInfo.color} text-xs`}>
                        <roleInfo.icon className="mr-1 h-3 w-3" />
                        {roleInfo.role}
                    </Badge>
                </div>
            </div>
        </>
    );
}
