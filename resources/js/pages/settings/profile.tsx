import { type BreadcrumbItem, type SharedData } from '@/types';
import { Transition } from '@headlessui/react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler } from 'react';

import DeleteUser from '@/components/delete-user';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { Mail, Shield, User } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
    {
        title: 'Pengaturan',
        href: '/settings/profile',
    },
];

type ProfileForm = {
    name: string;
    email: string;
};

export default function Profile({ mustVerifyEmail, status }: { mustVerifyEmail: boolean; status?: string }) {
    const { auth } = usePage<SharedData>().props;

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm<Required<ProfileForm>>({
        name: auth.user.name,
        email: auth.user.email,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        patch(route('profile.update'), {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Profile settings" />

            <SettingsLayout>
                <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 text-white">
                            <User className="h-6 w-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-gray-800">Informasi Profil</h2>
                            <p className="text-gray-600">Update nama dan alamat email Anda</p>
                        </div>
                    </div>

                    <Card className="border-0 bg-white/80 shadow-lg backdrop-blur-sm">
                        <CardContent className="p-6">
                            <form onSubmit={submit} className="space-y-6">
                                <div className="grid gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name" className="font-medium text-gray-700">
                                            <User className="mr-2 inline h-4 w-4" />
                                            Nama Lengkap
                                        </Label>
                                        <Input
                                            id="name"
                                            className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            required
                                            autoComplete="name"
                                            placeholder="Masukkan nama lengkap"
                                        />
                                        <InputError className="mt-2" message={errors.name} />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="font-medium text-gray-700">
                                            <Mail className="mr-2 inline h-4 w-4" />
                                            Alamat Email
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            required
                                            autoComplete="username"
                                            placeholder="Masukkan alamat email"
                                        />
                                        <InputError className="mt-2" message={errors.email} />
                                    </div>
                                </div>

                                {mustVerifyEmail && auth.user.email_verified_at === null && (
                                    <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
                                        <p className="text-sm text-yellow-800">
                                            Alamat email Anda belum diverifikasi.{' '}
                                            <Link
                                                href={route('verification.send')}
                                                method="post"
                                                as="button"
                                                className="font-medium text-yellow-900 underline decoration-yellow-400 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current"
                                            >
                                                Klik di sini untuk mengirim ulang email verifikasi.
                                            </Link>
                                        </p>

                                        {status === 'verification-link-sent' && (
                                            <div className="mt-2 text-sm font-medium text-green-600">Email verifikasi baru telah dikirim.</div>
                                        )}
                                    </div>
                                )}

                                <div className="flex items-center justify-between">
                                    <Button
                                        type="submit"
                                        className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                                        disabled={processing}
                                    >
                                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                    </Button>

                                    <Transition
                                        show={recentlySuccessful}
                                        enter="transition ease-in-out"
                                        enterFrom="opacity-0"
                                        leave="transition ease-in-out"
                                        leaveTo="opacity-0"
                                    >
                                        <p className="text-sm text-gray-600">Tersimpan.</p>
                                    </Transition>
                                </div>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="border-0 bg-white/80 shadow-lg backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center text-lg font-semibold text-gray-800">
                                <Shield className="mr-2 h-5 w-5 text-red-600" />
                                Hapus Akun
                            </CardTitle>
                            <CardDescription className="text-gray-600">
                                Setelah akun Anda dihapus, semua sumber dayanya akan dihapus secara permanen.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <DeleteUser />
                        </CardContent>
                    </Card>
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}
