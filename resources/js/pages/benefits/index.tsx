import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { Building2, Clock, Download, FileText, Filter, Heart, MoreHorizontal, Percent, Plus, Search, Users } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'BPJS & Health Benefits',
        href: '/benefits',
    },
];

export default function Benefits() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="BPJS & Kesejahteraan - HRIS Rumah Sakit Mata" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-[#1a2a3a] dark:via-[#2a3a4a] dark:to-[#1a2a3a]">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>

                <div className="relative container mx-auto px-4 py-8">
                    {/* Enhanced Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Heart className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">BPJS & Health Benefits</h1>
                                    <p className="text-gray-600 dark:text-gray-400">Manage employee health benefits and insurance</p>
                                </div>
                            </div>
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-green-400 to-blue-400">
                                <div className="h-2 w-2 animate-pulse rounded-full bg-white"></div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Statistics Cards */}
                    <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Enrolled</p>
                                    <p className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">1,247</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">100% coverage</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                    <Users className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Claims</p>
                                    <p className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">89</span>
                                    </p>
                                    <p className="text-xs text-green-600 dark:text-green-400">This month</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                    <FileText className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-orange-50/50 to-yellow-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-orange-800/20 dark:to-yellow-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-orange-500/5 via-yellow-500/5 to-red-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Claims</p>
                                    <p className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">23</span>
                                    </p>
                                    <p className="text-xs text-orange-600 dark:text-orange-400">Awaiting approval</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 shadow-lg">
                                    <Clock className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>

                        <div className="group hover:shadow-3xl transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-purple-50/50 to-pink-50/50 p-6 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:scale-105 dark:border-slate-600/50 dark:from-slate-800/90 dark:via-purple-800/20 dark:to-pink-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-indigo-500/5"></div>
                            <div className="relative flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Benefits</p>
                                    <p className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-3xl font-bold text-transparent">
                                        <span className="dark:text-white">8</span>
                                    </p>
                                    <p className="text-xs text-purple-600 dark:text-purple-400">Different types</p>
                                </div>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                    <Heart className="h-6 w-6 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Search and Filter */}
                    <div className="mb-8">
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="relative">
                                            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                            <input
                                                type="text"
                                                placeholder="Search benefits or employees..."
                                                className="w-full rounded-xl border border-gray-200 bg-white/80 px-10 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400"
                                            />
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Filter className="h-4 w-4 text-gray-500" />
                                            <select className="rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm backdrop-blur-sm transition-all duration-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-gray-600 dark:bg-gray-800/80 dark:text-white dark:focus:border-blue-400">
                                                <option>All Benefits</option>
                                                <option>Health Insurance</option>
                                                <option>Dental Care</option>
                                                <option>Vision Care</option>
                                                <option>Life Insurance</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button className="group transform rounded-xl bg-gradient-to-br from-blue-500 to-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Plus className="mr-2 inline h-4 w-4" />
                                            Add Benefit
                                        </button>
                                        <button className="group transform rounded-xl bg-gradient-to-br from-gray-500 to-gray-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            <Download className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Coverage Overview & Employee Participation */}
                    <div className="mt-10 mb-8 grid gap-6 md:grid-cols-2">
                        {/* Coverage Overview */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="mb-6 flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                        <Heart className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Coverage Overview</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Benefit types & coverage rates</p>
                                    </div>
                                </div>

                                {/* Monthly Statistics */}
                                <div className="mb-6 grid grid-cols-2 gap-4">
                                    <div className="rounded-lg bg-blue-50 p-3 text-center dark:bg-blue-900/20">
                                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">$45.2K</p>
                                        <p className="text-xs text-gray-600 dark:text-gray-400">Total Monthly Cost</p>
                                    </div>
                                    <div className="rounded-lg bg-green-50 p-3 text-center dark:bg-green-900/20">
                                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">94.2%</p>
                                        <p className="text-xs text-gray-600 dark:text-gray-400">Utilization Rate</p>
                                    </div>
                                </div>

                                {/* Coverage Breakdown */}
                                <div className="mb-6">
                                    <h4 className="mb-3 text-sm font-semibold text-gray-800 dark:text-white">Coverage Breakdown</h4>
                                    <div className="space-y-4">
                                        {[
                                            {
                                                type: 'Health Insurance',
                                                percent: 100,
                                                cost: '$18.5K',
                                                utilization: 98.5,
                                                color: 'from-blue-500 to-cyan-500',
                                            },
                                            {
                                                type: 'Dental Care',
                                                percent: 80,
                                                cost: '$8.2K',
                                                utilization: 85.2,
                                                color: 'from-green-500 to-emerald-500',
                                            },
                                            {
                                                type: 'Vision Care',
                                                percent: 90,
                                                cost: '$6.8K',
                                                utilization: 92.1,
                                                color: 'from-purple-500 to-pink-500',
                                            },
                                            {
                                                type: 'Life Insurance',
                                                percent: 100,
                                                cost: '$7.5K',
                                                utilization: 100.0,
                                                color: 'from-orange-500 to-red-500',
                                            },
                                            {
                                                type: 'Disability Insurance',
                                                percent: 100,
                                                cost: '$3.2K',
                                                utilization: 95.8,
                                                color: 'from-teal-500 to-green-500',
                                            },
                                            {
                                                type: 'Mental Health',
                                                percent: 70,
                                                cost: '$1.0K',
                                                utilization: 78.3,
                                                color: 'from-indigo-500 to-blue-500',
                                            },
                                        ].map((item, idx) => (
                                            <div key={idx}>
                                                <div className="mb-2 flex items-center justify-between">
                                                    <div className="flex items-center space-x-2">
                                                        <span className="text-sm font-semibold text-gray-800 dark:text-white">{item.type}</span>
                                                        <span className="text-xs text-gray-500 dark:text-gray-400">({item.percent}% coverage)</span>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-sm font-semibold text-gray-800 dark:text-white">{item.cost}</p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">{item.utilization}% used</p>
                                                    </div>
                                                </div>
                                                <div className="h-2 w-full rounded-full bg-blue-100 dark:bg-blue-900/30">
                                                    <div
                                                        className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                                                        style={{ width: '85.9%' }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Coverage Trends */}
                                <div className="mb-6">
                                    <h4 className="mb-3 text-sm font-semibold text-gray-800 dark:text-white">Monthly Trends</h4>
                                    <div className="space-y-3">
                                        {[
                                            {
                                                metric: 'New Enrollments',
                                                current: 23,
                                                previous: 18,
                                                trend: '+27.8%',
                                                color: 'text-green-600 dark:text-green-400',
                                            },
                                            {
                                                metric: 'Claims Filed',
                                                current: 89,
                                                previous: 76,
                                                trend: '+17.1%',
                                                color: 'text-blue-600 dark:text-blue-400',
                                            },
                                            {
                                                metric: 'Avg. Claim Amount',
                                                current: '$508',
                                                previous: '$485',
                                                trend: '+4.7%',
                                                color: 'text-orange-600 dark:text-orange-400',
                                            },
                                            {
                                                metric: 'Processing Time',
                                                current: '2.3 days',
                                                previous: '2.8 days',
                                                trend: '-17.9%',
                                                color: 'text-green-600 dark:text-green-400',
                                            },
                                        ].map((trend, idx) => (
                                            <div key={idx} className="flex items-center justify-between rounded-lg bg-gray-50 p-2 dark:bg-gray-800">
                                                <span className="text-sm text-gray-600 dark:text-gray-400">{trend.metric}</span>
                                                <div className="text-right">
                                                    <span className="text-sm font-semibold text-gray-800 dark:text-white">{trend.current}</span>
                                                    <span className={`ml-2 text-xs ${trend.color}`}>{trend.trend}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Cost Analysis */}
                                <div>
                                    <h4 className="mb-3 text-sm font-semibold text-gray-800 dark:text-white">Cost Analysis</h4>
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Per Employee Cost</span>
                                            <span className="text-sm font-bold text-gray-800 dark:text-white">$36.25/month</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Budget Utilization</span>
                                            <span className="text-sm font-bold text-green-600 dark:text-green-400">87.3%</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Savings vs Last Year</span>
                                            <span className="text-sm font-bold text-blue-600 dark:text-blue-400">$12.4K</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-gray-600 dark:text-gray-400">ROI on Benefits</span>
                                            <span className="text-sm font-bold text-purple-600 dark:text-purple-400">312%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Employee Participation */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="mb-6 flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                        <Users className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Employee Participation</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Top claimants & departments</p>
                                    </div>
                                </div>

                                {/* Key Metrics */}
                                <div className="mb-6 grid grid-cols-2 gap-4">
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                            <span className="dark:text-white">1,247</span>
                                        </p>
                                        <p className="text-xs text-gray-600 dark:text-gray-400">Total Enrolled</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                            <span className="dark:text-white">89</span>
                                        </p>
                                        <p className="text-xs text-gray-600 dark:text-gray-400">Active Claims</p>
                                    </div>
                                </div>

                                {/* Department Breakdown */}
                                <div className="mb-6">
                                    <h4 className="mb-3 text-sm font-semibold text-gray-800 dark:text-white">Department Participation</h4>
                                    <div className="space-y-3">
                                        {[
                                            { dept: 'Medical', enrolled: 456, claims: 34, color: 'from-blue-500 to-cyan-500' },
                                            { dept: 'Nursing', enrolled: 389, claims: 28, color: 'from-green-500 to-emerald-500' },
                                            { dept: 'Administration', enrolled: 234, claims: 15, color: 'from-purple-500 to-pink-500' },
                                            { dept: 'IT', enrolled: 89, claims: 8, color: 'from-orange-500 to-red-500' },
                                            { dept: 'Finance', enrolled: 79, claims: 4, color: 'from-teal-500 to-green-500' },
                                        ].map((item, idx) => (
                                            <div key={idx} className="flex items-center justify-between">
                                                <div className="flex items-center space-x-2">
                                                    <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${item.color}`}></div>
                                                    <span className="text-sm text-gray-600 dark:text-gray-400">{item.dept}</span>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-sm font-semibold text-gray-800 dark:text-white">{item.enrolled}</span>
                                                    <span className="text-xs text-gray-500 dark:text-gray-400"> / {item.claims} claims</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Age Group Participation */}
                                <div className="mb-6">
                                    <h4 className="mb-3 text-sm font-semibold text-gray-800 dark:text-white">Age Group Participation</h4>
                                    <div className="space-y-3">
                                        {[
                                            { age: '25-35', enrolled: 456, percentage: 36.6, color: 'from-blue-500 to-cyan-500' },
                                            { age: '36-45', enrolled: 389, percentage: 31.2, color: 'from-green-500 to-emerald-500' },
                                            { age: '46-55', enrolled: 234, percentage: 18.8, color: 'from-purple-500 to-pink-500' },
                                            { age: '55+', enrolled: 168, percentage: 13.4, color: 'from-orange-500 to-red-500' },
                                        ].map((item, idx) => (
                                            <div key={idx}>
                                                <div className="mb-1 flex items-center justify-between">
                                                    <span className="text-sm text-gray-600 dark:text-gray-400">{item.age}</span>
                                                    <span className="text-sm font-semibold text-gray-800 dark:text-white">{item.percentage}%</span>
                                                </div>
                                                <div className="h-2 w-full rounded-full bg-green-100 dark:bg-green-900/30">
                                                    <div
                                                        className="h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                                                        style={{ width: '67.2%' }}
                                                    ></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Top Claimants */}
                                <div>
                                    <h4 className="mb-3 text-sm font-semibold text-gray-800 dark:text-white">Top Claimants This Month</h4>
                                    <div className="space-y-2">
                                        {[
                                            { name: 'Dr. Sarah Wilson', dept: 'Medical', claims: 5, amount: '$1,250' },
                                            { name: 'Nurse John Doe', dept: 'Nursing', claims: 4, amount: '$890' },
                                            { name: 'Dr. Lisa Brown', dept: 'Medical', claims: 3, amount: '$720' },
                                            { name: 'Admin Maria', dept: 'Administration', claims: 2, amount: '$450' },
                                        ].map((claimant, idx) => (
                                            <div key={idx} className="flex items-center justify-between rounded-lg bg-gray-50 p-2 dark:bg-gray-800">
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800 dark:text-white">{claimant.name}</p>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">{claimant.dept}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm font-semibold text-gray-800 dark:text-white">{claimant.claims} claims</p>
                                                    <p className="text-xs text-gray-600 dark:text-gray-400">{claimant.amount}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Claims & Upcoming Renewals */}
                    <div className="mb-8 grid gap-6 md:grid-cols-2">
                        {/* Recent Claims */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-blue-50/50 to-green-50/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-blue-800/20 dark:to-green-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-blue-500/5 via-green-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="mb-6 flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-green-500 shadow-lg">
                                        <FileText className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Recent Claims</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Last 7 days</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        {
                                            name: 'Dr. Sarah Wilson',
                                            benefit: 'Health Insurance',
                                            date: '2024-07-03',
                                            amount: '$320',
                                            color: 'from-blue-500 to-cyan-500',
                                        },
                                        {
                                            name: 'Nurse John Doe',
                                            benefit: 'Dental Care',
                                            date: '2024-07-04',
                                            amount: '$120',
                                            color: 'from-green-500 to-emerald-500',
                                        },
                                        {
                                            name: 'Dr. Lisa Brown',
                                            benefit: 'Vision Care',
                                            date: '2024-07-05',
                                            amount: '$210',
                                            color: 'from-purple-500 to-pink-500',
                                        },
                                        {
                                            name: 'Dr. Mike Johnson',
                                            benefit: 'Life Insurance',
                                            date: '2024-07-06',
                                            amount: '$1,000',
                                            color: 'from-orange-500 to-red-500',
                                        },
                                    ].map((claim, idx) => (
                                        <div key={idx} className="flex items-center space-x-3">
                                            <div
                                                className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${claim.color} shadow-lg`}
                                            >
                                                <FileText className="h-4 w-4 text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-sm font-semibold text-gray-800 dark:text-white">{claim.name}</h4>
                                                <p className="text-xs text-gray-600 dark:text-gray-400">
                                                    {claim.benefit} • {claim.date}
                                                </p>
                                            </div>
                                            <span className="text-xs text-gray-500 dark:text-gray-400">{claim.amount}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Upcoming Renewals */}
                        <div className="overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-green-50/50 to-blue-50/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-green-800/20 dark:to-blue-800/20">
                            <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-green-500/5 via-blue-500/5 to-purple-500/5"></div>
                            <div className="relative p-6">
                                <div className="mb-6 flex items-center space-x-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg">
                                        <Clock className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Upcoming Renewals</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">Next 30 days</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        {
                                            name: 'Health Insurance',
                                            provider: 'BPJS Kesehatan',
                                            date: '2024-07-15',
                                            color: 'from-blue-500 to-cyan-500',
                                        },
                                        {
                                            name: 'Dental Care',
                                            provider: 'BPJS Ketenagakerjaan',
                                            date: '2024-07-20',
                                            color: 'from-green-500 to-emerald-500',
                                        },
                                        {
                                            name: 'Vision Care',
                                            provider: 'Private Insurance',
                                            date: '2024-07-25',
                                            color: 'from-purple-500 to-pink-500',
                                        },
                                        {
                                            name: 'Life Insurance',
                                            provider: 'AIA Insurance',
                                            date: '2024-07-28',
                                            color: 'from-orange-500 to-red-500',
                                        },
                                    ].map((renewal, idx) => (
                                        <div key={idx} className="flex items-center space-x-3">
                                            <div
                                                className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${renewal.color} shadow-lg`}
                                            >
                                                <Clock className="h-4 w-4 text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-sm font-semibold text-gray-800 dark:text-white">{renewal.name}</h4>
                                                <p className="text-xs text-gray-600 dark:text-gray-400">
                                                    {renewal.provider} • {renewal.date}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Popular Benefits */}
                    <div className="mb-8 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-2xl backdrop-blur-xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20">
                        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5"></div>
                        <div className="relative p-6">
                            <div className="mb-6 flex items-center space-x-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg">
                                    <Heart className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">Popular Benefits</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Most used benefits</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { name: 'Health Insurance', count: 320, color: 'from-blue-500 to-cyan-500' },
                                    { name: 'Dental Care', count: 210, color: 'from-green-500 to-emerald-500' },
                                    { name: 'Vision Care', count: 180, color: 'from-purple-500 to-pink-500' },
                                    { name: 'Life Insurance', count: 150, color: 'from-orange-500 to-red-500' },
                                    { name: 'Mental Health', count: 90, color: 'from-indigo-500 to-blue-500' },
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center space-x-3">
                                        <div
                                            className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${item.color} shadow-lg`}
                                        >
                                            <Heart className="h-4 w-4 text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-sm font-semibold text-gray-800 dark:text-white">{item.name}</h4>
                                        </div>
                                        <span className="text-xs text-gray-500 dark:text-gray-400">{item.count} claims</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Benefit Cards */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                name: 'Health Insurance',
                                provider: 'BPJS Kesehatan',
                                coverage: '100%',
                                employees: 1247,
                                status: 'Active',
                                avatar: 'HI',
                                color: 'from-blue-500 to-cyan-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                            {
                                name: 'Dental Care',
                                provider: 'BPJS Ketenagakerjaan',
                                coverage: '80%',
                                employees: 1247,
                                status: 'Active',
                                avatar: 'DC',
                                color: 'from-green-500 to-emerald-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                            {
                                name: 'Vision Care',
                                provider: 'Private Insurance',
                                coverage: '90%',
                                employees: 1247,
                                status: 'Active',
                                avatar: 'VC',
                                color: 'from-purple-500 to-pink-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                            {
                                name: 'Life Insurance',
                                provider: 'AIA Insurance',
                                coverage: '100%',
                                employees: 1247,
                                status: 'Active',
                                avatar: 'LI',
                                color: 'from-orange-500 to-red-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                            {
                                name: 'Disability Insurance',
                                provider: 'BPJS Ketenagakerjaan',
                                coverage: '100%',
                                employees: 1247,
                                status: 'Active',
                                avatar: 'DI',
                                color: 'from-teal-500 to-green-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                            {
                                name: 'Mental Health',
                                provider: 'Private Provider',
                                coverage: '70%',
                                employees: 1247,
                                status: 'Active',
                                avatar: 'MH',
                                color: 'from-indigo-500 to-blue-500',
                                statusColor: 'from-green-500 to-emerald-500',
                            },
                        ].map((benefit, index) => (
                            <div
                                key={index}
                                className="group transform overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-white/90 via-gray-50/50 to-white/50 shadow-xl backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl dark:border-slate-600/50 dark:from-slate-800/90 dark:via-gray-800/20 dark:to-slate-800/20"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-500/5 via-blue-500/5 to-purple-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                                <div className="relative p-6">
                                    <div className="mb-4 flex items-start justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div
                                                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${benefit.color} shadow-lg`}
                                            >
                                                <span className="text-sm font-bold text-white">{benefit.avatar}</span>
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-800 dark:text-gray-200">{benefit.name}</h3>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">{benefit.provider}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <span
                                                className={`rounded-full bg-gradient-to-r ${benefit.statusColor} px-3 py-1 text-xs font-semibold text-white shadow-lg`}
                                            >
                                                {benefit.status}
                                            </span>
                                            <button className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center space-x-2">
                                            <Percent className="h-4 w-4 text-gray-400" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Coverage: {benefit.coverage}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Users className="h-4 w-4 text-gray-400" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Employees: {benefit.employees}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Building2 className="h-4 w-4 text-gray-400" />
                                            <span className="text-sm text-gray-600 dark:text-gray-400">Provider: {benefit.provider}</span>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <button className="group transform rounded-lg bg-gradient-to-br from-blue-500 to-green-500 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            View Details
                                        </button>
                                        <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                            Edit
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Enhanced Pagination */}
                    <div className="mt-8 flex items-center justify-between">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Showing 1 to 6 of 8 results</p>
                        <div className="flex items-center space-x-2">
                            <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                Previous
                            </button>
                            <button className="group transform rounded-lg bg-gradient-to-br from-blue-500 to-green-500 px-3 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                1
                            </button>
                            <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                2
                            </button>
                            <button className="group transform rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 px-3 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
