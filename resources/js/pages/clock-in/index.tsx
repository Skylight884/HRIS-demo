import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { AlertCircle, ArrowLeft, Calendar, Clock, Info, LogIn, LogOut, User, CheckCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Clock In/Out', href: '/clock-in' },
];

export default function ClockInPage({ employee, todayAttendance, currentTime, currentDate }: any) {
    const [loading, setLoading] = useState<'in' | 'out' | null>(null);
    const [attendance, setAttendance] = useState<any>(todayAttendance);
    const [now, setNow] = useState<Date>(new Date());
    const [selectedShift, setSelectedShift] = useState<string>('07:00');

    const shiftOptions = [
        { time: '06:00', label: '06:00 AM' },
        { time: '07:00', label: '07:00 AM' },
        { time: '08:00', label: '08:00 AM' },
        { time: '09:00', label: '09:00 AM' },
    ];

    const isLate = () => {
        if (!selectedShift) return false;
        const currentTime = now.toTimeString().slice(0, 5); // Format: HH:MM
        return currentTime > selectedShift;
    };

    const getLateStatus = () => {
        if (!attendance?.check_in) return null;
        const checkInTime = attendance.check_in; // Format: HH:MM:SS
        const shiftTime = selectedShift + ':00'; // Format: HH:MM:SS
        return checkInTime > shiftTime;
    };

    // Realtime clock ticker
    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const doAction = async (action: 'in' | 'out') => {
        try {
            setLoading(action);
            const requestBody: any = { action };
            if (action === 'in') {
                requestBody.shift_time = selectedShift;
                requestBody.is_late = isLate();
            }
            const res = await fetch('/clock-in', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content ?? '',
                },
                body: JSON.stringify(requestBody),
            });
            const data = await res.json();
            if (data?.attendance) setAttendance(data.attendance);
        } catch {
            // ignore
        } finally {
            setLoading(null);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Clock In/Out - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-r from-[#edf5ff] via-[#f2f9ff] to-[#effcf6]">
                <div className="mx-auto max-w-7xl px-6 py-8 text-center">
                    <div className="mb-4 text-left">
                        {typeof window !== 'undefined' && window.location.search.includes('source=manager') ? (
                            <Link
                                href="/attendance/manager"
                                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-emerald-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:from-blue-600 hover:to-emerald-600"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Manager Attendance
                            </Link>
                        ) : (
                            <Link
                                href="/my-attendance"
                                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-emerald-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:from-blue-600 hover:to-emerald-600"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to My Attendance
                            </Link>
                        )}
                    </div>
                    <h1 className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-[28px] leading-tight font-semibold text-transparent">
                        Clock In/Out System
                    </h1>
                    <p className="mt-1 text-[13px] font-medium text-[#6b7c8f]">Record your daily attendance with ease</p>
                </div>

                <div className="mx-auto max-w-7xl px-6 pb-8">
                    <div className="grid gap-6 md:grid-cols-2">
                        {/* Live Clock Card */}
                        <Card className="rounded-2xl border border-[#e8eef5] bg-white shadow-md">
                            <CardContent className="h-[220px] p-10 text-center">
                                <div className="mb-2 text-[64px] leading-none font-extrabold tracking-widest text-[#1f2d3a]">
                                    {now.toLocaleTimeString('id-ID')}
                                </div>
                                <div className="text-[13px] font-medium text-[#6b7c8f]">
                                    <Calendar className="mr-2 inline h-4 w-4" />
                                    {(currentDate ? new Date(currentDate) : now).toLocaleDateString('id-ID', {
                                        weekday: 'long',
                                        day: '2-digit',
                                        month: 'long',
                                        year: 'numeric',
                                    })}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Status Card */}
                        <Card className="rounded-2xl border border-[#e8eef5] bg-white shadow-md">
                            <CardContent className="relative h-[220px] p-6">
                                <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-[#f0f6ff] to-[#f7fcfd]" />
                                <div className="mb-3 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-[#0b3b59]" />
                                        <h3 className="text-[18px] font-semibold text-[#24323f]">Today's Status</h3>
                                    </div>
                                </div>
                                <div className="space-y-3 text-[#3b4a5a]">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[#7a8ba0]">Status:</span>
                                        <div className="min-w-[150px] text-right">
                                            <span
                                                className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[12px] font-semibold ${attendance?.check_in ? 'border-green-200 bg-green-50 text-green-700' : 'border-[#d9e6f5] bg-white/70 text-[#6b7c8f]'}`}
                                            >
                                                <AlertCircle className="h-4 w-4" />
                                                {attendance?.check_in ? 'Clocked In' : 'Belum Clock In'}
                                            </span>
                                        </div>
                                    </div>
                                    {attendance?.check_in && (
                                        <div className="flex items-center justify-between">
                                            <span className="text-[#7a8ba0]">Late Status:</span>
                                            <div className="min-w-[150px] text-right">
                                                <span
                                                    className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[12px] font-semibold ${
                                                        getLateStatus()
                                                            ? 'border-red-200 bg-red-50 text-red-700'
                                                            : 'border-green-200 bg-green-50 text-green-700'
                                                    }`}
                                                >
                                                    {getLateStatus() ? (
                                                        <AlertCircle className="h-4 w-4" />
                                                    ) : (
                                                        <CheckCircle className="h-4 w-4" />
                                                    )}
                                                    {getLateStatus() ? 'Late' : 'On Time'}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                    <div className="flex items-center justify-between">
                                        <span className="text-[#7a8ba0]">Check In:</span>
                                        <span className="min-w-[64px] text-right font-semibold">
                                            {attendance?.check_in
                                                ? new Date(`2000-01-01T${attendance.check_in}`).toLocaleTimeString('id-ID', {
                                                      hour: '2-digit',
                                                      minute: '2-digit',
                                                  })
                                                : '-'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[#7a8ba0]">Check Out:</span>
                                        <span className="min-w-[64px] text-right font-semibold">
                                            {attendance?.check_out
                                                ? new Date(`2000-01-01T${attendance.check_out}`).toLocaleTimeString('id-ID', {
                                                      hour: '2-digit',
                                                      minute: '2-digit',
                                                  })
                                                : '-'}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                        {/* Employee */}
                        <Card className="rounded-2xl border border-[#e8eef5] bg-white shadow-md">
                            <CardContent className="p-6">
                                <div className="mb-4 flex items-center gap-2">
                                    <User className="h-4 w-4 text-[#0b3b59]" />
                                    <h3 className="text-lg font-semibold text-gray-800">Employee Information</h3>
                                </div>
                                <div className="space-y-2 text-gray-700">
                                    <div className="flex items-center justify-between">
                                        <span className="mr-2 font-medium">Name:</span>
                                        <span className="text-right font-bold">{employee?.name}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="mr-2 font-medium">Department:</span>
                                        <span className="text-right font-bold">{employee?.department ?? '-'}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="mr-2 font-medium">Employee ID:</span>
                                        <span className="text-right font-bold">#{employee?.id}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Instructions */}
                        <Card className="rounded-2xl border border-[#e8eef5] bg-white shadow-md">
                            <CardContent className="p-6">
                                <div className="mb-4 flex items-center gap-2">
                                    <Info className="h-4 w-4 text-[#0b3b59]" />
                                    <h3 className="text-lg font-semibold text-gray-800">Instructions</h3>
                                </div>
                                <ul className="list-disc space-y-2 pl-6 text-gray-700">
                                    <li>Click "Clock In" when you start your work day</li>
                                    <li>Click "Clock Out" when you finish your work day</li>
                                    <li>You can only clock in once per day</li>
                                    <li>You can only clock out after clocking in</li>
                                    <li>Make sure to clock out before leaving the office</li>
                                    <li>Contact HR if you encounter any issues</li>
                                </ul>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Shift Selection */}
                    {!attendance?.check_in && (
                        <Card className="mt-6 rounded-2xl border border-[#e8eef5] bg-white shadow-md">
                            <CardContent className="p-6">
                                <div className="mb-4 flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-[#0b3b59]" />
                                    <h3 className="text-lg font-semibold text-gray-800">Select Your Shift</h3>
                                </div>
                                <p className="mb-4 text-sm text-gray-600">
                                    Choose your shift time to automatically detect late arrival
                                </p>
                                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                                    {shiftOptions.map((shift) => (
                                        <button
                                            key={shift.time}
                                            onClick={() => setSelectedShift(shift.time)}
                                            className={`rounded-xl border-2 p-4 text-center transition-all duration-200 ${
                                                selectedShift === shift.time
                                                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                                                    : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:bg-blue-50'
                                            }`}
                                        >
                                            <div className="text-lg font-bold">{shift.label}</div>
                                            <div className="text-xs text-gray-500">Shift Start</div>
                                        </button>
                                    ))}
                                </div>
                                {isLate() && (
                                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-red-700">
                                        <AlertCircle className="h-4 w-4" />
                                        <span className="text-sm font-medium">
                                            Warning: You are arriving late for your {selectedShift} shift
                                        </span>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    )}

                    {/* Work Schedule Table */}
                    <Card className="mt-6 rounded-2xl border border-[#e8eef5] bg-white shadow-md">
                        <CardContent className="p-6">
                            <div className="mb-4 flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-[#0b3b59]" />
                                <h3 className="text-lg font-semibold text-gray-800">Work Schedule</h3>
                            </div>
                            <p className="mb-4 text-sm text-gray-600">
                                Please refer to the schedule below for your shift working hours and rest times
                            </p>
                            <div className="overflow-hidden rounded-lg border border-gray-200">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gradient-to-r from-blue-50 to-emerald-50">
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Shift Time</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Work Hours</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rest Time</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Total Hours</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        <tr className="hover:bg-gray-50 transition-colors">
                                            <td className="px-4 py-3 text-sm font-medium text-blue-600">06:00 AM</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">06:00 - 15:00</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">10:00 - 11:00</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">8 hours</td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 transition-colors">
                                            <td className="px-4 py-3 text-sm font-medium text-blue-600">07:00 AM</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">07:00 - 16:00</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">11:00 - 12:00</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">8 hours</td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 transition-colors">
                                            <td className="px-4 py-3 text-sm font-medium text-blue-600">08:00 AM</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">08:00 - 17:00</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">12:00 - 13:00</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">8 hours</td>
                                        </tr>
                                        <tr className="hover:bg-gray-50 transition-colors">
                                            <td className="px-4 py-3 text-sm font-medium text-blue-600">09:00 AM</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">09:00 - 18:00</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">13:00 - 14:00</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">8 hours</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="mt-4 rounded-lg bg-blue-50 p-3">
                                <div className="flex items-start gap-2">
                                    <Info className="h-4 w-4 text-blue-600 mt-0.5" />
                                    <div className="text-sm text-blue-700">
                                        <p className="font-medium mb-1">Important Notes:</p>
                                        <ul className="list-disc list-inside space-y-1 text-xs">
                                            <li>All shifts include a 1-hour rest period</li>
                                            <li>Total working hours per day: 8 hours (excluding rest time)</li>
                                            <li>Please clock in on time according to your selected shift</li>
                                            <li>Late arrivals will be automatically detected and recorded</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Actions */}
                    <Card className="mt-6 rounded-2xl border border-[#e8eef5] bg-white shadow-md">
                        <CardContent className="flex flex-col gap-4 p-6">
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-[#0b3b59]" />
                                <h3 className="text-lg font-semibold text-gray-800">Attendance Actions</h3>
                            </div>
                            <div className="flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
                                <div className="flex items-center gap-3 text-gray-700">
                                    <Info className="h-5 w-5 text-blue-500" />
                                    <span className="font-medium">
                                        {!attendance?.check_in
                                            ? `Selected shift: ${selectedShift} - ${isLate() ? 'You will be marked as late' : 'You are on time'}`
                                            : 'Use the buttons to record your attendance'}
                                    </span>
                                </div>
                                <div className="flex gap-3">
                                    <Button
                                        disabled={!!attendance?.check_in || loading === 'in'}
                                        onClick={() => doAction('in')}
                                        className={`h-11 rounded-xl px-5 text-white shadow-sm transition-all duration-200 disabled:opacity-60 ${
                                            isLate()
                                                ? 'bg-red-500 hover:bg-red-600'
                                                : 'bg-[#16a34a] hover:bg-[#12833d]'
                                        }`}
                                    >
                                        <LogIn className="mr-2 h-5 w-5" /> 
                                        {isLate() ? 'Clock In (Late)' : 'Clock In'}
                                    </Button>
                                    <Button
                                        disabled={!attendance?.check_in || !!attendance?.check_out || loading === 'out'}
                                        onClick={() => doAction('out')}
                                        variant="outline"
                                        className="h-11 rounded-xl border border-[#cfe0f5] px-5 text-[#1e66c3] shadow-sm transition-all duration-200 hover:bg-[#f3f8ff] disabled:opacity-60"
                                    >
                                        <LogOut className="mr-2 h-5 w-5" /> Clock Out
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}




