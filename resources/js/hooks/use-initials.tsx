import { useCallback } from 'react';

export function useInitials() {
    return useCallback((fullName: string | undefined | null): string => {
        if (!fullName || typeof fullName !== 'string') return 'U';

        const names = fullName.trim().split(' ');

        if (names.length === 0) return 'U';
        if (names.length === 1) return names[0].charAt(0).toUpperCase() || 'U';

        const firstInitial = names[0].charAt(0);
        const lastInitial = names[names.length - 1].charAt(0);

        return `${firstInitial}${lastInitial}`.toUpperCase() || 'U';
    }, []);
}
