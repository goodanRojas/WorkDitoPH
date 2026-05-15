import { router } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../Components/Layouts/AdminLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Card from '../../Components/UI/Card';
import Button from '../../Components/UI/Button';
import StatusBadge from '../../Components/UI/StatusBadge';
import Pagination from '../../Components/UI/Pagination';
import BaseModal from '../../Components/Modals/BaseModal';
import Select from '../../Components/UI/Select';
import Badge from '../../Components/UI/Badge';
import SalaryRange from '../../Components/UI/SalaryRange';

export default function AdminJobPostApprovals({ jobPosts, filters = {} }) {
    const [selectedJob, setSelectedJob] = useState(null);
    const [processing, setProcessing] = useState(null);

    const submitAction = (jobId, action, onSuccess) => {
        setProcessing(`${jobId}:${action}`);
        router.patch(`/admin/job-posts/${jobId}/${action}`, {}, {
            preserveScroll: true,
            onSuccess: () => onSuccess?.(),
            onFinish: () => setProcessing(null),
        });
    };

    return (
        <AdminLayout current="Job Posts" title="Job Post Approval" subtitle="Review listings before they go public">
            <PageHeader title="Job Post Approvals" description="Check category, employer, and location before approving public visibility." />
            <div className="max-w-xs">
                <Select
                    value={filters.status || 'pending_approval'}
                    onChange={(event) => router.get('/admin/job-posts/pending', { status: event.target.value }, { preserveState: true, replace: true })}
                >
                    <option value="pending_approval">Pending Approval</option>
                    <option value="open">Open</option>
                    <option value="rejected">Rejected</option>
                    <option value="draft">Draft</option>
                    <option value="closed">Closed</option>
                    <option value="paused">Paused</option>
                </Select>
            </div>
            <Card className="space-y-4 p-6">
                {jobPosts.data.map((job) => (
                    <div key={job.id} className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-100 p-4 lg:grid-cols-[1.3fr_1fr_0.8fr_1fr]">
                        <div>
                            <p className="font-semibold text-slate-900">{job.title}</p>
                            <p className="text-sm text-slate-500">{job.employer}</p>
                        </div>
                        <p className="text-sm text-slate-600">{job.location}</p>
                        <StatusBadge status={job.status} />
                        <div className="flex flex-wrap gap-2">
                            <Button
                                variant="success"
                                size="sm"
                                onClick={() => submitAction(job.id, 'approve')}
                                loading={processing === `${job.id}:approve`}
                                disabled={job.statusRaw === 'open'}
                            >
                                Approve
                            </Button>
                            <Button
                                variant="danger"
                                size="sm"
                                onClick={() => submitAction(job.id, 'reject')}
                                loading={processing === `${job.id}:reject`}
                                disabled={job.statusRaw === 'rejected'}
                            >
                                Reject
                            </Button>
                            <Button variant="secondary" size="sm" onClick={() => setSelectedJob(job)}>View Details</Button>
                        </div>
                    </div>
                ))}
            </Card>
            <Pagination paginator={jobPosts} />
            <BaseModal
                open={Boolean(selectedJob)}
                onClose={() => setSelectedJob(null)}
                title={selectedJob?.title || 'Job Details'}
                footer={selectedJob ? (
                    <div className="flex justify-end gap-3">
                        <Button variant="secondary" onClick={() => setSelectedJob(null)}>Close</Button>
                        <Button
                            variant="danger"
                            onClick={() => submitAction(selectedJob.id, 'reject', () => setSelectedJob(null))}
                            loading={processing === `${selectedJob.id}:reject`}
                            disabled={selectedJob.statusRaw === 'rejected'}
                        >
                            Reject
                        </Button>
                        <Button
                            variant="success"
                            onClick={() => submitAction(selectedJob.id, 'approve', () => setSelectedJob(null))}
                            loading={processing === `${selectedJob.id}:approve`}
                            disabled={selectedJob.statusRaw === 'open'}
                        >
                            Approve
                        </Button>
                    </div>
                ) : null}
            >
                {selectedJob && (
                    <div className="space-y-4 text-sm text-slate-600">
                        <div>
                            <p className="font-semibold text-slate-900">{selectedJob.employer}</p>
                            <p>{selectedJob.location}, {selectedJob.province}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Badge>{selectedJob.category}</Badge>
                            <Badge tone="blue">{selectedJob.employmentType}</Badge>
                            <Badge tone="amber">{selectedJob.workSetup}</Badge>
                        </div>
                        <SalaryRange min={selectedJob.salaryMin} max={selectedJob.salaryMax} type={selectedJob.salaryType} />
                        <div>
                            <h4 className="font-semibold text-slate-900">Description</h4>
                            <p className="mt-1">{selectedJob.description}</p>
                        </div>
                        {selectedJob.qualifications && (
                            <div>
                                <h4 className="font-semibold text-slate-900">Qualifications</h4>
                                <p className="mt-1">{selectedJob.qualifications}</p>
                            </div>
                        )}
                        {selectedJob.responsibilities && (
                            <div>
                                <h4 className="font-semibold text-slate-900">Responsibilities</h4>
                                <p className="mt-1">{selectedJob.responsibilities}</p>
                            </div>
                        )}
                        {selectedJob.skills?.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {selectedJob.skills.map((skill) => (
                                    <Badge key={skill} tone="slate">{skill}</Badge>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </BaseModal>
        </AdminLayout>
    );
}
