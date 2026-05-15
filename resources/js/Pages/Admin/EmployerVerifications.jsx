import { router } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../Components/Layouts/AdminLayout';
import PageHeader from '../../Components/UI/PageHeader';
import EmployerCard from '../../Components/Cards/EmployerCard';
import EmployerVerificationModal from '../../Components/Modals/EmployerVerificationModal';
import Pagination from '../../Components/UI/Pagination';
import Select from '../../Components/UI/Select';

export default function AdminEmployerVerifications({ employers, filters = {} }) {
    const [selectedEmployer, setSelectedEmployer] = useState(null);
    const [processing, setProcessing] = useState(false);

    const submitAction = (action) => {
        if (!selectedEmployer) {
            return;
        }

        setProcessing(true);
        router.patch(`/admin/employers/${selectedEmployer.id}/${action}`, {}, {
            preserveScroll: true,
            onSuccess: () => setSelectedEmployer(null),
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <AdminLayout current="Verifications" title="Employer Verifications" subtitle="Review employer business records and approval status">
            <PageHeader title="Employer Verification Queue" description="Approve trusted companies and flag issues before listings go live." />
            <div className="max-w-xs">
                <Select
                    value={filters.status || 'pending'}
                    onChange={(event) => router.get('/admin/employers/verifications', { status: event.target.value }, { preserveState: true, replace: true })}
                >
                    <option value="pending">Pending</option>
                    <option value="verified">Verified</option>
                    <option value="rejected">Rejected</option>
                </Select>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
                {employers.data.map((employer) => (
                    <div key={employer.id} onClick={() => setSelectedEmployer(employer)}>
                        <EmployerCard employer={employer} actionLabel="View details" />
                    </div>
                ))}
            </div>
            <Pagination paginator={employers} />
            <EmployerVerificationModal
                open={Boolean(selectedEmployer)}
                onClose={() => setSelectedEmployer(null)}
                employer={selectedEmployer}
                onApprove={() => submitAction('approve')}
                onReject={() => submitAction('reject')}
                processing={processing}
            />
        </AdminLayout>
    );
}
