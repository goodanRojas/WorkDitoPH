import { Link, router } from '@inertiajs/react';
import EmployerLayout from '../../Components/Layouts/EmployerLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Button from '../../Components/UI/Button';
import Card from '../../Components/UI/Card';
import Badge from '../../Components/UI/Badge';
import StatusBadge from '../../Components/UI/StatusBadge';
import SalaryRange from '../../Components/UI/SalaryRange';

export default function JobPostDetails({ jobPost }) {
    const actionButton = (() => {
        switch (jobPost.statusRaw) {
            case 'draft':
            case 'rejected':
                return (
                    <Button onClick={() => router.patch(`/employer/job-posts/${jobPost.id}/submit-for-approval`)}>
                        Submit for Approval
                    </Button>
                );
            case 'open':
                return (
                    <>
                        <Button variant="secondary" onClick={() => router.patch(`/employer/job-posts/${jobPost.id}/pause`)}>Pause</Button>
                        <Button variant="danger" onClick={() => router.patch(`/employer/job-posts/${jobPost.id}/close`)}>Close</Button>
                    </>
                );
            case 'paused':
                return (
                    <>
                        <Button variant="secondary" onClick={() => router.patch(`/employer/job-posts/${jobPost.id}/reopen`)}>Reopen</Button>
                        <Button variant="danger" onClick={() => router.patch(`/employer/job-posts/${jobPost.id}/close`)}>Close</Button>
                    </>
                );
            default:
                return null;
        }
    })();

    return (
        <EmployerLayout current="Job Posts" title="Job Post Details" subtitle="Review the full details and manage this listing">
            <PageHeader
                title={jobPost.title}
                description="Review your published content, hiring requirements, and current moderation status."
                action={(
                    <div className="flex flex-wrap gap-2">
                        <Button as={Link} href={`/employer/job-posts/${jobPost.id}/edit`} variant="secondary">Edit</Button>
                        <Button as={Link} href={`/employer/job-posts/${jobPost.id}/applicants`} variant="secondary">View Applicants</Button>
                        {actionButton}
                    </div>
                )}
            />
            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                <Card className="space-y-5 p-6">
                    <div className="flex flex-wrap items-center gap-3">
                        <StatusBadge status={jobPost.status} />
                        <Badge>{jobPost.category}</Badge>
                        <Badge tone="blue">{jobPost.employmentType}</Badge>
                        <Badge tone="amber">{jobPost.workSetup}</Badge>
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-900">Description</h3>
                        <p className="mt-2 text-sm text-slate-600">{jobPost.description}</p>
                    </div>
                    {jobPost.qualifications && (
                        <div>
                            <h3 className="font-semibold text-slate-900">Qualifications</h3>
                            <p className="mt-2 text-sm text-slate-600">{jobPost.qualifications}</p>
                        </div>
                    )}
                    {jobPost.responsibilities && (
                        <div>
                            <h3 className="font-semibold text-slate-900">Responsibilities</h3>
                            <p className="mt-2 text-sm text-slate-600">{jobPost.responsibilities}</p>
                        </div>
                    )}
                    {jobPost.skills?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {jobPost.skills.map((skill) => (
                                <Badge key={skill} tone="slate">{skill}</Badge>
                            ))}
                        </div>
                    )}
                </Card>
                <Card className="space-y-4 p-6">
                    <div>
                        <p className="text-sm text-slate-500">Company</p>
                        <p className="font-semibold text-slate-900">{jobPost.company}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Location</p>
                        <p className="font-semibold text-slate-900">{jobPost.location}</p>
                        <p className="text-sm text-slate-500">{jobPost.barangay ? `${jobPost.barangay}, ` : ''}{jobPost.municipality}, {jobPost.province}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Salary</p>
                        <SalaryRange min={jobPost.salaryMin} max={jobPost.salaryMax} type={jobPost.salaryType} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Vacancies</p>
                        <p className="font-semibold text-slate-900">{jobPost.vacancies}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Application deadline</p>
                        <p className="font-semibold text-slate-900">{jobPost.applicationDeadline || 'No deadline set'}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Applicants</p>
                        <p className="font-semibold text-slate-900">{jobPost.applicantsCount}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Created</p>
                        <p className="font-semibold text-slate-900">{jobPost.createdAt}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Last updated</p>
                        <p className="font-semibold text-slate-900">{jobPost.updatedAt}</p>
                    </div>
                </Card>
            </div>
        </EmployerLayout>
    );
}
