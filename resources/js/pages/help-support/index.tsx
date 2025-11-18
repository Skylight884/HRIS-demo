import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

export default function HelpSupport() {
    return (
        <AppLayout breadcrumbs={[{ title: 'Help & Support', href: '/help-support' }]}>
            <Head title="Help & Support" />
            <div className="p-6">
                <h1 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Help & Support</h1>
                <div className="grid gap-4 md:grid-cols-2">
                    {/* Contact */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Contact</h2>
                        <p className="text-sm text-gray-700 dark:text-gray-300">Email: support@company.com</p>
                        <p className="text-sm text-gray-700 dark:text-gray-300">Hours: Mon–Fri, 09:00–17:00</p>
                        <a
                            className="mt-3 inline-block rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                            href="mailto:support@company.com?subject=HRIS%20Support"
                        >
                            Contact Support
                        </a>
                    </div>

                    {/* Resources */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Resources</h2>
                        <ul className="list-disc pl-5 text-sm text-gray-700 dark:text-gray-300">
                            <li>
                                <a className="text-blue-600 hover:underline dark:text-blue-400" href="#">
                                    User Guide (PDF)
                                </a>
                            </li>
                            <li>
                                <a className="text-blue-600 hover:underline dark:text-blue-400" href="#faq">
                                    FAQs
                                </a>
                            </li>
                            <li>
                                <a className="text-blue-600 hover:underline dark:text-blue-400" href="#">
                                    Report an Issue
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Quick Links</h2>
                        <ul className="space-y-2 text-sm text-blue-600 dark:text-blue-400">
                            <li>
                                <a className="hover:underline" href="/attendance">
                                    Attendance
                                </a>
                            </li>
                            <li>
                                <a className="hover:underline" href="/leave-requests/department">
                                    Cuti & Izin
                                </a>
                            </li>
                            <li>
                                <a className="hover:underline" href="/employees">
                                    Employees
                                </a>
                            </li>
                            <li>
                                <a className="hover:underline" href="/contracts">
                                    Contracts
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Submit a Ticket */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 md:col-span-2 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Submit a Ticket</h2>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert("Support ticket submitted. We'll get back to you soon.");
                            }}
                            className="grid gap-3 sm:grid-cols-2"
                        >
                            <div className="sm:col-span-1">
                                <label className="mb-1 block text-xs font-medium text-gray-500 dark:text-gray-400">Subject</label>
                                <input
                                    className="w-full rounded-lg border border-gray-200 bg-white p-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                                    placeholder="Describe the issue"
                                />
                            </div>
                            <div className="sm:col-span-1">
                                <label className="mb-1 block text-xs font-medium text-gray-500 dark:text-gray-400">Category</label>
                                <select className="w-full rounded-lg border border-gray-200 bg-white p-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
                                    <option>Bug</option>
                                    <option>Access</option>
                                    <option>Feature Request</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div className="sm:col-span-2">
                                <label className="mb-1 block text-xs font-medium text-gray-500 dark:text-gray-400">Details</label>
                                <textarea
                                    rows={4}
                                    className="w-full rounded-lg border border-gray-200 bg-white p-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                                    placeholder="Provide more information"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <button type="submit" className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700">
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Release Notes & Status */}
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Release Notes</h2>
                        <ul className="list-disc pl-5 text-sm text-gray-700 dark:text-gray-300">
                            <li>v1.8.2 — Improved dark mode toggle performance</li>
                            <li>v1.8.1 — Manager contract view updates</li>
                            <li>v1.8.0 — Department leave dashboard</li>
                        </ul>
                    </div>
                    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">System Status</h2>
                        <ul className="space-y-1 text-sm">
                            <li>
                                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-500"></span>API: Operational
                            </li>
                            <li>
                                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-500"></span>Database: Operational
                            </li>
                            <li>
                                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-yellow-500"></span>Notifications: Degraded
                            </li>
                        </ul>
                    </div>

                    {/* FAQ */}
                    <div id="faq" className="rounded-xl border border-gray-200 bg-white p-4 md:col-span-2 dark:border-gray-700 dark:bg-gray-900">
                        <h2 className="mb-2 font-semibold text-gray-900 dark:text-white">Frequently Asked Questions</h2>
                        <details className="rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                            <summary className="cursor-pointer text-sm font-medium text-gray-900 dark:text-white">
                                How do I reset my password?
                            </summary>
                            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                                Go to Settings → Password and follow the steps to update your password.
                            </p>
                        </details>
                        <details className="mt-3 rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                            <summary className="cursor-pointer text-sm font-medium text-gray-900 dark:text-white">
                                How do I submit a leave request?
                            </summary>
                            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                                Open Cuti & Izin → New Request, fill details, and submit. Your manager will be notified.
                            </p>
                        </details>
                        <details className="mt-3 rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                            <summary className="cursor-pointer text-sm font-medium text-gray-900 dark:text-white">
                                Why can’t I see some pages?
                            </summary>
                            <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                                Access depends on your role (Admin/Manager/User). Contact admin if you need additional permissions.
                            </p>
                        </details>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
