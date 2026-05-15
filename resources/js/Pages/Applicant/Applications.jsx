import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import ApplicantLayout from '../../Components/Layouts/ApplicantLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Card from '../../Components/UI/Card';
import StatusBadge from '../../Components/UI/StatusBadge';
import Button from '../../Components/UI/Button';
import ApplicationTimeline from '../../Components/UI/ApplicationTimeline';
import ConfirmModal from '../../Components/Modals/ConfirmModal';
import Pagination from '../../Components/UI/Pagination';
import Select from '../../Components/UI/Select';
import EmptyState from '../../Components/UI/EmptyState';

export default function ApplicantApplications({ applications, filters = {}, statusCounts = {} }) {
    const [withdrawOpen, setWithdrawOpen] = useState(false);
    const [selectedApplication, setSelectedApplication] = useState(null);
    const [withdrawing, setWithdrawing] = useState(false);

    const openWithdraw = (application) => {
        setSelectedApplication(application);
        setWithdrawOpen(true);
    };

    const closeWithdraw = () => {
        if (withdrawing) {
            return;
        }

        setWithdrawOpen(false);
        setSelectedApplication(null);
    };

    const confirmWithdraw = () => {
        if (!selectedApplication?.withdrawUrl) {
            return;
        }

        setWithdrawing(true);
        router.patch(selectedApplication.withdrawUrl, {
            status: filters.status || '',
            page: applications.current_page,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setWithdrawOpen(false);
                setSelectedApplication(null);
            },
            onFinish: () => setWithdrawing(false),
        });
    };

    return (
        <ApplicantLayout current="My Applications" title="My Applications" subtitle="Track every application in one view">
            <PageHeader title="Submitted Applications" description="See statuses, timelines, and next steps for your job applications." />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    { label: 'Submitted', value: statusCounts.submitted ?? 0 },
                    { label: 'Under Review', value: statusCounts.under_review ?? 0 },
                    { label: 'Shortlisted', value: statusCounts.shortlisted ?? 0 },
                    { label: 'Interview', value: statusCounts.interview ?? 0 },
                ].map((item) => (
                    <Card key={item.label} className="p-5">
                        <p className="text-3xl font-semibold text-slate-900">{item.value}</p>
                        <p className="mt-2 text-sm text-slate-500">{item.label}</p>
                    </Card>
                ))}
            </div>

            <div className="max-w-xs">
                <Select
                    value={filters.status || ''}
                    onChange={(event) => router.get('/applicant/applications', { status: event.target.value }, { preserveState: true, preserveScroll: true, replace: true })}
                >
                    <option value="">All statuses</option>
                    <option value="submitted">Submitted</option>
                    <option value="under_review">Under Review</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="interview">Interview</option>
                    <option value="hired">Hired</option>
                    <option value="rejected">Rejected</option>
                    <option value="withdrawn">Withdrawn</option>
                </Select>
            </div>

            {applications.data.length > 0 ? (
                <>
                    <div className="space-y-5">
                        {applications.data.map((application) => (
                            <Card key={application.id} className="grid gap-6 p-6 lg:grid-cols-[1fr_0.7fr]">
                                <div className="space-y-4">
                                    <div className="flex flex-wrap items-center justify-between gap-4">
                                        <div>
                                            <h3 className="text-xl font-semibold text-slate-900">{application.appliedJob}</h3>
                                            <p className="mt-1 text-sm text-slate-500">{application.name} • Applied {application.dateApplied}</p>
                                        </div>
                                        <StatusBadge status={application.status} />
                                    </div>
                                    <div className="flex flex-wrap gap-3">
                                        <Button as={Link} href={application.detailsUrl} variant="secondary" size="sm">
                                            View Details
                                        </Button>
                                        {application.canWithdraw && (
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                onClick={() => openWithdraw(application)}
                                                loading={withdrawing && selectedApplication?.id === application.id}
                                            >
                                                Withdraw Application
                                            </Button>
                                        )}
                                    </div>
                                </div>
                                <div className="surface-muted p-5">
                                    <ApplicationTimeline completed={application.timeline} />
                                </div>
                            </Card>
                        ))}
                    </div>
                    <Pagination paginator={applications} />
                </>
            ) : (
                <EmptyState
                    title="No applications found"
                    description="You have not submitted any applications for this status yet."
                    actionLabel="Find Jobs"
                    onAction={() => router.get('/applicant/jobs')}
                />
            )}

            <ConfirmModal
                open={withdrawOpen}
                onClose={closeWithdraw}
                title="Withdraw application"
                description={`Are you sure you want to withdraw your application for ${selectedApplication?.appliedJob || 'this job'}? This action may notify the employer.`}
                confirmLabel="Withdraw"
                onConfirm={confirmWithdraw}
                confirmLoading={withdrawing}
            />
        </ApplicantLayout>
    );
}
