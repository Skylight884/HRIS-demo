import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

export default function ManagerRequestsCreate({ budgetCodes }: { budgetCodes: any[] }) {
    const [form, setForm] = useState<any>({
        request_type: 'new_hire',
        target_position_title: '',
        employment_type: 'permanent',
        headcount: 1,
        candidate_source: 'unspecified',
        justification: '',
        desired_start_date: '',
        duration_end_date: '',
        budget_code: '',
        estimated_cost: '',
        estimated_cost_display: '',
        current_department: '',
        target_department: '',
        transfer_reason: '',
        borrowing_department: '',
        return_date: '',
        borrowing_reason: '',
        current_employee_name: '',
        current_employee_id: '',
        replacement_reason: '',
        last_working_date: '',
        knowledge_transfer_period: '',
        critical_skills: '',
        immediate_replacement: '',
        transition_period: '',
    });

    // Form persistence - save to localStorage
    useEffect(() => {
        const savedForm = localStorage.getItem('manager-request-form');
        if (savedForm) {
            try {
                const parsedForm = JSON.parse(savedForm);
                setForm(parsedForm);
            } catch (error) {
                console.error('Error parsing saved form:', error);
            }
        }
    }, []);

    // Save form to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('manager-request-form', JSON.stringify(form));
    }, [form]);

    // Clear form from localStorage after successful submission
    const clearSavedForm = () => {
        localStorage.removeItem('manager-request-form');
    };

    const isTemporary = useMemo(
        () => form.employment_type === 'temporary' || form.request_type === 'temporary_borrow',
        [form.employment_type, form.request_type],
    );
    const isContract = useMemo(
        () => form.employment_type === 'contract' || form.request_type === 'contractor',
        [form.employment_type, form.request_type],
    );
    const isPermanent = useMemo(() => form.employment_type === 'permanent', [form.employment_type]);
    const isNewHire = useMemo(() => form.request_type === 'new_hire', [form.request_type]);
    const isTransfer = useMemo(() => form.request_type === 'internal_transfer', [form.request_type]);
    const isBorrow = useMemo(() => form.request_type === 'temporary_borrow', [form.request_type]);
    const isReplacement = useMemo(() => form.request_type === 'replacement', [form.request_type]);

    function submit(e: any) {
        e.preventDefault();
        // Send numeric estimated_cost stripped from formatting
        const payload = {
            ...form,
            estimated_cost: form.estimated_cost,
        };

        // Clear saved form after submission
        clearSavedForm();

        router.post('/manager-requests', payload);
    }

    // Local helper for currency grouping (IDR-style: 3.000.000)
    function formatRupiahFromDigits(digits: string): string {
        if (!digits) return '';
        // Insert dots every 3 digits
        const withDots = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        return withDots;
    }

    const estimatedCostRef = useRef<HTMLInputElement>(null);
    function handleEstimatedCostChange(e: React.ChangeEvent<HTMLInputElement>) {
        const raw = e.target.value;
        const caret = e.target.selectionStart ?? raw.length;
        // Count digits before the caret to restore position after formatting
        const digitsBeforeCaret = raw.slice(0, caret).replace(/\D/g, '').length;
        const allDigits = raw.replace(/\D/g, '');
        const formatted = formatRupiahFromDigits(allDigits);
        const formattedBeforeCaret = formatRupiahFromDigits(allDigits.slice(0, digitsBeforeCaret));
        const newCaretPos = formattedBeforeCaret.length;

        setForm({
            ...form,
            estimated_cost: allDigits,
            estimated_cost_display: formatted,
        });

        // Restore caret position after React updates the value
        requestAnimationFrame(() => {
            if (estimatedCostRef.current) {
                estimatedCostRef.current.setSelectionRange(newCaretPos, newCaretPos);
            }
        });
    }

    return (
        <AppLayout>
            <Head title="New Manager Request" />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
                <div className="container mx-auto px-4 py-8">
                    <div className="mb-6 flex items-center justify-between">
                        <h1 className="text-2xl font-bold">New Request</h1>
                        <Link
                            href="/manager-requests"
                            className="group relative flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-300 hover:scale-105 hover:bg-gray-50 hover:shadow-md"
                        >
                            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-green-500">
                                <ArrowLeft className="h-3 w-3 text-white" />
                            </div>
                            Back
                        </Link>
                    </div>
                    <form onSubmit={submit} className="space-y-6 rounded-xl border bg-white/90 p-6 shadow-xl backdrop-blur">
                        {/* Basic Information */}
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-sm font-medium">Request Type</label>
                                <select
                                    value={form.request_type}
                                    onChange={(e) => setForm({ ...form, request_type: e.target.value })}
                                    className="w-full rounded-lg border p-2"
                                >
                                    <option value="new_hire">New Hire</option>
                                    <option value="internal_transfer">Internal Transfer</option>
                                    <option value="temporary_borrow">Temporary Borrow</option>
                                    <option value="contractor">Contractor</option>
                                    <option value="replacement">Replacement</option>
                                    <option value="extension">Extension/Renewal</option>
                                </select>
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">Employment Type</label>
                                <select
                                    value={form.employment_type}
                                    onChange={(e) => setForm({ ...form, employment_type: e.target.value })}
                                    className="w-full rounded-lg border p-2"
                                >
                                    <option value="permanent">Permanent</option>
                                    <option value="contract">Contract</option>
                                    <option value="temporary">Temporary</option>
                                    <option value="intern">Intern</option>
                                </select>
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">Position Title</label>
                                <input
                                    value={form.target_position_title}
                                    onChange={(e) => setForm({ ...form, target_position_title: e.target.value })}
                                    className="w-full rounded-lg border p-2"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">Headcount</label>
                                <input
                                    type="number"
                                    min={1}
                                    value={form.headcount}
                                    onChange={(e) => setForm({ ...form, headcount: parseInt(e.target.value) })}
                                    className="w-full rounded-lg border p-2"
                                />
                            </div>
                        </div>

                        {/* Dynamic fields based on Request Type and Employment Type */}
                        <div className="grid gap-4 md:grid-cols-2">
                            {/* Request Type Specific Fields */}
                            {isNewHire && (
                                <>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">Candidate Source</label>
                                        <select
                                            value={form.candidate_source}
                                            onChange={(e) => setForm({ ...form, candidate_source: e.target.value })}
                                            className="w-full rounded-lg border p-2"
                                        >
                                            <option value="unspecified">Unspecified</option>
                                            <option value="external">External Candidate</option>
                                            <option value="internal">Internal Transfer</option>
                                            <option value="referral">Employee Referral</option>
                                            <option value="agency">Recruitment Agency</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">Justification</label>
                                        <textarea
                                            value={form.justification}
                                            onChange={(e) => setForm({ ...form, justification: e.target.value })}
                                            placeholder="Explain why this position is needed..."
                                            className="w-full rounded-lg border p-2"
                                            rows={3}
                                        />
                                    </div>
                                </>
                            )}

                            {isTransfer && (
                                <>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">Current Department</label>
                                        <select
                                            value={form.current_department}
                                            onChange={(e) => setForm({ ...form, current_department: e.target.value })}
                                            className="w-full rounded-lg border p-2"
                                        >
                                            <option value="">Select Department</option>
                                            <option value="Medical">Medical</option>
                                            <option value="Nursing">Nursing</option>
                                            <option value="Information Technology">Information Technology</option>
                                            <option value="Finance">Finance</option>
                                            <option value="Marketing">Marketing</option>
                                            <option value="Administration">Administration</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">Target Department</label>
                                        <select
                                            value={form.target_department}
                                            onChange={(e) => setForm({ ...form, target_department: e.target.value })}
                                            className="w-full rounded-lg border p-2"
                                        >
                                            <option value="">Select Department</option>
                                            <option value="Medical">Medical</option>
                                            <option value="Nursing">Nursing</option>
                                            <option value="Information Technology">Information Technology</option>
                                            <option value="Finance">Finance</option>
                                            <option value="Marketing">Marketing</option>
                                            <option value="Administration">Administration</option>
                                        </select>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="mb-1 block text-sm font-medium">Transfer Reason</label>
                                        <textarea
                                            value={form.transfer_reason}
                                            onChange={(e) => setForm({ ...form, transfer_reason: e.target.value })}
                                            placeholder="Explain the reason for transfer..."
                                            className="w-full rounded-lg border p-2"
                                            rows={3}
                                        />
                                    </div>
                                </>
                            )}

                            {isBorrow && (
                                <>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">Borrowing Department</label>
                                        <select
                                            value={form.borrowing_department}
                                            onChange={(e) => setForm({ ...form, borrowing_department: e.target.value })}
                                            className="w-full rounded-lg border p-2"
                                        >
                                            <option value="">Select Department</option>
                                            <option value="Medical">Medical</option>
                                            <option value="Nursing">Nursing</option>
                                            <option value="Information Technology">Information Technology</option>
                                            <option value="Finance">Finance</option>
                                            <option value="Marketing">Marketing</option>
                                            <option value="Administration">Administration</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">Return Date</label>
                                        <input
                                            type="date"
                                            value={form.return_date}
                                            onChange={(e) => setForm({ ...form, return_date: e.target.value })}
                                            className="w-full rounded-lg border p-2"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="mb-1 block text-sm font-medium">Borrowing Reason</label>
                                        <textarea
                                            value={form.borrowing_reason}
                                            onChange={(e) => setForm({ ...form, borrowing_reason: e.target.value })}
                                            placeholder="Explain why this employee is needed..."
                                            className="w-full rounded-lg border p-2"
                                            rows={3}
                                        />
                                    </div>
                                </>
                            )}

                            {isReplacement && (
                                <>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">Current Employee Name</label>
                                        <input
                                            type="text"
                                            value={form.current_employee_name}
                                            onChange={(e) => setForm({ ...form, current_employee_name: e.target.value })}
                                            placeholder="e.g., John Doe"
                                            className="w-full rounded-lg border p-2"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">Current Employee ID</label>
                                        <input
                                            type="text"
                                            value={form.current_employee_id}
                                            onChange={(e) => setForm({ ...form, current_employee_id: e.target.value })}
                                            placeholder="e.g., EMP-0001"
                                            className="w-full rounded-lg border p-2"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">Replacement Reason</label>
                                        <select
                                            value={form.replacement_reason}
                                            onChange={(e) => setForm({ ...form, replacement_reason: e.target.value })}
                                            className="w-full rounded-lg border p-2"
                                        >
                                            <option value="">Select Reason</option>
                                            <option value="resignation">Resignation</option>
                                            <option value="promotion">Promotion</option>
                                            <option value="termination">Termination</option>
                                            <option value="retirement">Retirement</option>
                                            <option value="health_issues">Health Issues</option>
                                            <option value="performance">Performance Issues</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">Last Working Date</label>
                                        <input
                                            type="date"
                                            value={form.last_working_date}
                                            onChange={(e) => setForm({ ...form, last_working_date: e.target.value })}
                                            className="w-full rounded-lg border p-2"
                                        />
                                    </div>

                                    {/* Conditional fields based on replacement reason */}
                                    {(form.replacement_reason === 'resignation' || form.replacement_reason === 'promotion') && (
                                        <div>
                                            <label className="mb-1 block text-sm font-medium">Knowledge Transfer Period (days)</label>
                                            <input
                                                type="number"
                                                min="0"
                                                max="30"
                                                value={form.knowledge_transfer_period}
                                                onChange={(e) => setForm({ ...form, knowledge_transfer_period: parseInt(e.target.value) })}
                                                placeholder="e.g., 5"
                                                className="w-full rounded-lg border p-2"
                                            />
                                        </div>
                                    )}

                                    {(form.replacement_reason === 'termination' || form.replacement_reason === 'performance') && (
                                        <div>
                                            <label className="mb-1 block text-sm font-medium">Immediate Replacement Required</label>
                                            <select
                                                value={form.immediate_replacement || ''}
                                                onChange={(e) => setForm({ ...form, immediate_replacement: e.target.value })}
                                                className="w-full rounded-lg border p-2"
                                            >
                                                <option value="">Select Priority</option>
                                                <option value="immediate">Immediate (Same day)</option>
                                                <option value="urgent">Urgent (Within 1 week)</option>
                                                <option value="standard">Standard (Within 2 weeks)</option>
                                            </select>
                                        </div>
                                    )}

                                    {(form.replacement_reason === 'health_issues' || form.replacement_reason === 'retirement') && (
                                        <div>
                                            <label className="mb-1 block text-sm font-medium">Transition Period (days)</label>
                                            <input
                                                type="number"
                                                min="0"
                                                max="90"
                                                value={form.transition_period || ''}
                                                onChange={(e) => setForm({ ...form, transition_period: parseInt(e.target.value) })}
                                                placeholder="e.g., 30"
                                                className="w-full rounded-lg border p-2"
                                            />
                                        </div>
                                    )}

                                    <div className="md:col-span-2">
                                        <label className="mb-1 block text-sm font-medium">Critical Skills/Knowledge Required</label>
                                        <textarea
                                            value={form.critical_skills}
                                            onChange={(e) => setForm({ ...form, critical_skills: e.target.value })}
                                            placeholder="List critical skills, knowledge, or specific experience the replacement must have..."
                                            className="w-full rounded-lg border p-2"
                                            rows={3}
                                        />
                                    </div>
                                </>
                            )}

                            {/* Employment Type Specific Fields */}
                            {isTemporary && (
                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        End Date <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        value={form.duration_end_date}
                                        onChange={(e) => setForm({ ...form, duration_end_date: e.target.value })}
                                        className="w-full rounded-lg border p-2"
                                    />
                                </div>
                            )}

                            {isContract && (
                                <>
                                    <div>
                                        <label className="mb-1 block text-sm font-medium">Budget Code</label>
                                        <select
                                            value={form.budget_code}
                                            onChange={(e) => setForm({ ...form, budget_code: e.target.value })}
                                            className="w-full rounded-lg border p-2"
                                        >
                                            <option value="">Select Budget Code</option>
                                            {budgetCodes?.map((code) => (
                                                <option key={code.code} value={code.code}>
                                                    {code.code} - {code.name} ({code.department})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="relative">
                                        <label className="mb-1 block text-sm font-medium">Estimated Cost</label>
                                        <input
                                            type="text"
                                            inputMode="numeric"
                                            placeholder="3.000.000"
                                            ref={estimatedCostRef}
                                            value={form.estimated_cost_display}
                                            onChange={handleEstimatedCostChange}
                                            className="h-11 w-full rounded-lg border px-3 pr-24"
                                        />
                                        <span className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 text-sm text-gray-500">
                                            Rp
                                        </span>
                                    </div>
                                </>
                            )}

                            {isPermanent && (
                                <div>
                                    <label className="mb-1 block text-sm font-medium">Budget Code</label>
                                    <select
                                        value={form.budget_code}
                                        onChange={(e) => setForm({ ...form, budget_code: e.target.value })}
                                        className="w-full rounded-lg border p-2"
                                    >
                                        <option value="">Select Budget Code</option>
                                        {budgetCodes?.map((code) => (
                                            <option key={code.code} value={code.code}>
                                                {code.code} - {code.name} ({code.department})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            {/* Common fields for all types */}
                            <div>
                                <label className="mb-1 block text-sm font-medium">Desired Start Date</label>
                                <input
                                    type="date"
                                    value={form.desired_start_date}
                                    onChange={(e) => setForm({ ...form, desired_start_date: e.target.value })}
                                    className="w-full rounded-lg border p-2"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => {
                                    setForm({
                                        request_type: 'new_hire',
                                        target_position_title: '',
                                        employment_type: 'permanent',
                                        headcount: 1,
                                        candidate_source: 'unspecified',
                                        justification: '',
                                        desired_start_date: '',
                                        duration_end_date: '',
                                        budget_code: '',
                                        estimated_cost: '',
                                        estimated_cost_display: '',
                                        current_department: '',
                                        target_department: '',
                                        transfer_reason: '',
                                        borrowing_department: '',
                                        return_date: '',
                                        borrowing_reason: '',
                                        current_employee_name: '',
                                        current_employee_id: '',
                                        replacement_reason: '',
                                        last_working_date: '',
                                        knowledge_transfer_period: '',
                                        critical_skills: '',
                                        immediate_replacement: '',
                                        transition_period: '',
                                    });
                                    clearSavedForm();
                                }}
                                className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-gray-700 hover:bg-gray-50"
                            >
                                Clear Form
                            </button>
                            <button className="rounded-lg bg-gradient-to-r from-blue-600 to-green-600 px-5 py-2.5 text-white">Submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
