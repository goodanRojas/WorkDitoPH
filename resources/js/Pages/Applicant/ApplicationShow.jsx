import { Link } from '@inertiajs/react';
import ApplicantLayout from '../../Components/Layouts/ApplicantLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Card from '../../Components/UI/Card';
import StatusBadge from '../../Components/UI/StatusBadge';
import Button from '../../Components/UI/Button';
import ApplicationTimeline from '../../Components/UI/ApplicationTimeline';
import Badge from '../../Components/UI/Badge';

export default function ApplicantApplicationShow({ application, job }) {
    return (
        <ApplicantLayout current="My Applications" title="Application Details" subtitle="Review the full application record and next steps">
            <PageHeader
                title={application.appliedJob}
                description={`Submitted to ${application.name} on ${application.dateApplied}.`}
                action={<Button as={Link} href="/applicant/applications" variant="secondary">Back to Applications</Button>}
            />

            <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                <Card className="space-y-6 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-semibold text-slate-900">{application.appliedJob}</h2>
                            <p className="mt-1 text-sm text-slate-500">{application.name}</p>
                        </div>
                        <StatusBadge status={application.status} />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="surface-muted p-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Date Applied</p>
                            <p className="mt-2 text-sm text-slate-700">{application.dateApplied}</p>
                        </div>
                        <div className="surface-muted p-4">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Latest Review</p>
                            <p className="mt-2 text-sm text-slate-700">{application.reviewedAt || 'Awaiting employer review'}</p>
                        </div>
                    </div>

                    {application.coverLetter && (
                        <div>
                            <p className="text-sm font-semibold text-slate-900">Cover Letter</p>
                            <p className="mt-3 text-sm leading-7 text-slate-600">{application.coverLetter}</p>
                        </div>
                    )}

                    {application.employerNotes && (
                        <div>
                            <p className="text-sm font-semibold text-slate-900">Employer Notes</p>
                            <p className="mt-3 text-sm leading-7 text-slate-600">{application.employerNotes}</p>
                        </div>
                    )}

                    {application.resumeFile && (
                        <div>
                            <p className="text-sm font-semibold text-slate-900">Submitted Resume</p>
                            <a
                                href={`/storage/${application.resumeFile}`}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-3 inline-flex text-sm font-medium text-primary-600 transition hover:text-primary-700"
                            >
                                View uploaded resume
                            </a>
                        </div>
                    )}
                </Card>

                <div className="space-y-6">
                    <Card className="space-y-5 p-6">
                        <p className="text-sm font-semibold text-slate-900">Application Timeline</p>
                        <ApplicationTimeline completed={application.timeline} />
                    </Card>

                    <Card className="space-y-5 p-6">
                        <p className="text-sm font-semibold text-slate-900">Job Snapshot</p>
                        <div className="space-y-3 text-sm text-slate-600">
                            <p><span className="font-medium text-slate-800">Category:</span> {job.category}</p>
                            <p><span className="font-medium text-slate-800">Location:</span> {job.municipality}, {job.province}</p>
                            <p><span className="font-medium text-slate-800">Work Setup:</span> {job.workSetup}</p>
                            <p><span className="font-medium text-slate-800">Employment Type:</span> {job.employmentType}</p>
                        </div>
                        {job.skills?.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {job.skills.map((skill) => (
                                    <Badge key={skill}>{skill}</Badge>
                                ))}
                            </div>
                        )}
                    </Card>
                </div>
            </div>
        </ApplicantLayout>
    );
}
