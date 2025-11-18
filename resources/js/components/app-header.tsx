import { AppLogo } from '@/components/app-logo';
import { AppearanceDropdown } from '@/components/appearance-dropdown';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { usePage } from '@inertiajs/react';
import { Bell, Calendar, Clock, Eye, Heart, LogOut, Mail, Search, Settings, Stethoscope, TrendingUp, User } from 'lucide-react';

export function AppHeader() {
    const auth = usePage().props.auth as any;
    const user = auth.user;

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-gradient-to-r from-white/95 via-blue-50/30 to-green-50/30 backdrop-blur-xl dark:border-gray-800 dark:from-slate-900/95 dark:via-blue-900/20 dark:to-green-900/20">
            <div className="flex h-16 items-center justify-between px-4">
                {/* Left Section - Logo and Search */}
                <div className="flex items-center space-x-4">
                    <AppLogo className="h-8 w-auto" />

                    {/* Enhanced Search Bar */}
                    <div className="relative hidden md:block">
                        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <Input
                            placeholder="Search employees, reports, or documents..."
                            className="w-80 border-gray-200 bg-white/80 pl-10 focus:border-blue-500 dark:border-gray-700 dark:bg-slate-800/80 dark:focus:border-blue-400"
                        />
                    </div>
                </div>

                {/* Center Section - Quick Stats */}
                <div className="hidden items-center space-x-6 lg:flex">
                    <div className="flex items-center space-x-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                            <Heart className="h-4 w-4 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Patients Today</p>
                            <p className="text-sm font-bold text-gray-900 dark:text-gray-100">247</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                            <Stethoscope className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Surgeries</p>
                            <p className="text-sm font-bold text-gray-900 dark:text-gray-100">18</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                            <Eye className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Consultations</p>
                            <p className="text-sm font-bold text-gray-900 dark:text-gray-100">156</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                            <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-400">Attendance</p>
                            <p className="text-sm font-bold text-gray-900 dark:text-gray-100">95.3%</p>
                        </div>
                    </div>
                </div>

                {/* Right Section - Notifications and User */}
                <div className="flex items-center space-x-4">
                    {/* Notifications */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="relative">
                                <Bell className="h-5 w-5" />
                                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-blue-500 text-xs text-white">3</Badge>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-80">
                            <DropdownMenuLabel className="flex items-center justify-between">
                                <span>Notifications</span>
                                <Button variant="ghost" size="sm" className="text-xs">
                                    Mark all read
                                </Button>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />

                            <DropdownMenuItem className="flex items-start space-x-3 p-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                                    <User className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">New employee registered</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">Dr. Sarah Johnson joined Medical Department</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500">2 hours ago</p>
                                </div>
                            </DropdownMenuItem>

                            <DropdownMenuItem className="flex items-start space-x-3 p-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                                    <Clock className="h-4 w-4 text-green-600 dark:text-green-400" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Attendance milestone</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">95.3% attendance rate achieved today</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500">4 hours ago</p>
                                </div>
                            </DropdownMenuItem>

                            <DropdownMenuItem className="flex items-start space-x-3 p-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                                    <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Staff meeting reminder</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">Tomorrow at 9:00 AM in Conference Room A</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500">6 hours ago</p>
                                </div>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Messages */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="relative">
                                <Mail className="h-5 w-5" />
                                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-blue-500 text-xs text-white">2</Badge>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-80">
                            <DropdownMenuLabel className="flex items-center justify-between">
                                <span>Messages</span>
                                <Button variant="ghost" size="sm" className="text-xs">
                                    View all
                                </Button>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />

                            <DropdownMenuItem className="flex items-start space-x-3 p-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src="/avatars/01.png" />
                                    <AvatarFallback>JD</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Dr. John Doe</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">Regarding the LASIK training schedule...</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500">1 hour ago</p>
                                </div>
                            </DropdownMenuItem>

                            <DropdownMenuItem className="flex items-start space-x-3 p-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src="/avatars/02.png" />
                                    <AvatarFallback>MJ</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Nurse Mary Johnson</p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">Patient consultation room assignment...</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-500">3 hours ago</p>
                                </div>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Appearance Toggle */}
                    <AppearanceDropdown />

                    {/* User Profile */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={user.avatar} alt={user.name} />
                                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-green-500 text-white">
                                        {user.name?.charAt(0) || 'U'}
                                    </AvatarFallback>
                                </Avatar>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56" align="end" forceMount>
                            <DropdownMenuLabel className="font-normal">
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm leading-none font-medium">{user.name}</p>
                                    <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <User className="mr-2 h-4 w-4" />
                                <span>Profile</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Settings className="mr-2 h-4 w-4" />
                                <span>Settings</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Log out</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
}
