import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import EmployerLayout from '../../Components/Layouts/EmployerLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Button from '../../Components/UI/Button';
import Card from '../../Components/UI/Card';
import StatusBadge from '../../Components/UI/StatusBadge';
import Input from '../../Components/UI/Input';
import Select from '../../Components/UI/Select';
import Pagination from '../../Components/UI/Pagination';
import EmptyState from '../../Components/UI/EmptyState';
import StatCard from '../../Components/UI/StatCard';
import { BriefcaseBusiness, Clock3, PauseCircle, XCircle } from 'lucide-react';

export default function EmployerJobPosts({ jobPosts, filters = {}, statusCounts = {} }) {
    const [keyword, setKeyword] = useState(filters.keyword || '');
    const [processingAction, setProcessingAction] = useState(null);

    const runFilter = (next = {}) => {
        router.get('/employer/job-posts', {
            ...filters,
            ...next,
            page: 1,
        }, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const updateStatus = (jobId, action) => {
        setProcessingAction(`${jobId}:${action}`);
        router.patch(`/employer/job-posts/${jobId}/${action}`, {}, {
            preserveScroll: true,
            onFinish: () => setProcessingAction(null),
        });
    };

    const renderActionButton = (job) => {
        if (job.statusRaw === 'draft' || job.statusRaw === 'rejected') {
            return (
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => updateStatus(job.id, 'submit-for-approval')}
                    loading={processingAction === `${job.id}:submit-for-approval`}
                >
                    Submit for Approval
                </Button>
            );
        }

        if (job.statusRaw === 'pending_approval') {
            return <Button variant="ghost" size="sm" disabled>Waiting for Approval</Button>;
        }

        if (job.statusRaw === 'open') {
            return (
                <div className="flex flex-wrap gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateStatus(job.id, 'pause')}
                        loading={processingAction === `${job.id}:pause`}
                    >
                        Pause
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateStatus(job.id, 'close')}
                        loading={processingAction === `${job.id}:close`}
                    >
                        Close
                    </Button>
                </div>
            );
        }

        if (job.statusRaw === 'paused') {
            return (
                <div className="flex flex-wrap gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateStatus(job.id, 'reopen')}
                        loading={processingAction === `${job.id}:reopen`}
                    >
                        Reopen
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateStatus(job.id, 'close')}
                        loading={processingAction === `${job.id}:close`}
                    >
                        Close
                    </Button>
                </div>
            );
        }

        return <Button variant="ghost" size="sm" disabled>Closed</Button>;
    };

    return (
        <EmployerLayout current="Job Posts" title="Job Posts" subtitle="Manage every listing from one page">
            <PageHeader
                title="Manage Job Posts"
                description="Review statuses, edit details, and monitor applicant activity."
                action={<Button as={Link} href="/employer/job-posts/create">Create Job</Button>}
            />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <StatCard icon={BriefcaseBusiness} label="Total" value={jobPosts.total || 0} helper="All your job posts" />
                <StatCard icon={Clock3} label="Pending" value={statusCounts.pending_approval || 0} helper="Awaiting admin review" />
                <StatCard icon={PauseCircle} label="Open" value={statusCounts.open || 0} helper="Visible to applicants" />
                <StatCard icon={XCircle} label="Closed" value={statusCounts.closed || 0} helper="No longer accepting applicants" />
            </div>
            <form className="grid gap-4 md:grid-cols-[1.3fr_1fr_auto]" onSubmit={(event) => {
                event.preventDefault();
                runFilter({ keyword });
            }}>
                <Input placeholder="Search job title, category, or location..." value={keyword} onChange={(event) => setKeyword(event.target.value)} />
                <Select value={filters.status || ''} onChange={(event) => runFilter({ status: event.target.value })}>
                    <option value="">All statuses</option>
                    <option value="draft">Draft</option>
                    <option value="pending_approval">Pending Approval</option>
                    <option value="open">Open</option>
                    <option value="closed">Closed</option>
                    <option value="paused">Paused</option>
                    <option value="rejected">Rejected</option>
                </Select>
                <Button type="submit" variant="secondary">Search</Button>
            </form>
            <Card className="overflow-hidden p-0">
                <div className="grid grid-cols-[1.5fr_1fr_0.8fr_1.2fr] gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4 text-sm font-semibold text-slate-600">
                    <span>Job Title</span>
                    <span>Location</span>
                    <span>Status</span>
                    <span>Actions</span>
                </div>
                {jobPosts.data.length > 0 ? jobPosts.data.map((job) => (
                    <div key={job.id} className="grid grid-cols-1 gap-4 border-b border-slate-100 px-6 py-5 text-sm last:border-b-0 lg:grid-cols-[1.5fr_1fr_0.8fr_1.2fr]">
                        <div>
                            <p className="font-semibold text-slate-900">{job.title}</p>
                            <p className="text-slate-500">{job.category}</p>
                        </div>
                        <p className="text-slate-600">{job.municipality}</p>
                        <StatusBadge status={job.status} />
                        <div className="flex flex-wrap gap-2">
                            <Button as={Link} href={`/employer/job-posts/${job.id}`} variant="secondary" size="sm">View Details</Button>
                            <Button as={Link} href={`/employer/job-posts/${job.id}/edit`} variant="secondary" size="sm">Edit</Button>
                            <Button as={Link} href={`/employer/job-posts/${job.id}/applicants`} variant="secondary" size="sm">View Applicants</Button>
                            {renderActionButton(job)}
                        </div>
                    </div>
                )) : (
                    <div className="p-8">
                        <EmptyState
                            title="No job posts yet."
                            description="Create your first job post to start receiving applications from WorkDitoPH applicants."
                        />
                    </div>
                )}
            </Card>
            <Pagination paginator={jobPosts} />
        </EmployerLayout>
    );
}
