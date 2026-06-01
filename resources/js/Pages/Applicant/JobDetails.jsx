import { router } from '@inertiajs/react';
import { useState } from 'react';
import ApplicantLayout from '../../Components/Layouts/ApplicantLayout';
import Card from '../../Components/UI/Card';
import Badge from '../../Components/UI/Badge';
import Button from '../../Components/UI/Button';
import SalaryRange from '../../Components/UI/SalaryRange';
import JobTypeBadge from '../../Components/UI/JobTypeBadge';
import CompanyReviewsPanel from '../../Components/UI/CompanyReviewsPanel';

export default function ApplicantJobDetails({ job, reviewSummary = null, reviews = null, reviewFilters = {} }) {
    const [saved, setSaved] = useState(Boolean(job.saved));
    const [applied, setApplied] = useState(Boolean(job.applied));
    const [saving, setSaving] = useState(false);
    const [applying, setApplying] = useState(false);

    const toggleSave = () => {
        if (saving) {
            return;
        }

        setSaving(true);

        if (saved) {
            router.delete(`/applicant/jobs/${job.id}/save`, {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => setSaved(false),
                onFinish: () => setSaving(false),
            });

            return;
        }

        router.post(`/applicant/jobs/${job.id}/save`, {}, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => setSaved(true),
            onFinish: () => setSaving(false),
        });
    };

    const applyToJob = () => {
        if (applied || applying) {
            return;
        }

        setApplying(true);

        router.post(`/applicant/jobs/${job.id}/apply`, {}, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => setApplied(true),
            onFinish: () => setApplying(false),
        });
    };

    return (
        <ApplicantLayout current="Find Jobs" title="Job Details" subtitle="Review the full role before applying">
            <Card className="space-y-6 p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-3xl font-semibold text-slate-900">{job.title}</h1>
                            {job.featured && <Badge tone="green">Featured</Badge>}
                        </div>
                        <p className="mt-2 text-sm font-medium text-slate-600">{job.company}</p>
                        <p className="mt-1 text-sm text-slate-500">{job.municipality}, {job.province}</p>
                    </div>
                    <Badge tone="green">{job.status}</Badge>
                </div>
                <div className="flex flex-wrap gap-4">
                    <JobTypeBadge employmentType={job.employmentType} workSetup={job.workSetup} />
                    <SalaryRange min={job.salaryMin} max={job.salaryMax} type={job.salaryType} />
                </div>
                <div>
                    <h3 className="font-semibold text-slate-900">Description</h3>
                    <p className="mt-2 text-sm text-slate-500">{job.description}</p>
                </div>
                {job.qualifications && (
                    <div>
                        <h3 className="font-semibold text-slate-900">Qualifications</h3>
                        <p className="mt-2 text-sm text-slate-500">{job.qualifications}</p>
                    </div>
                )}
                {job.responsibilities && (
                    <div>
                        <h3 className="font-semibold text-slate-900">Responsibilities</h3>
                        <p className="mt-2 text-sm text-slate-500">{job.responsibilities}</p>
                    </div>
                )}
                <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                        <Badge key={skill}>{skill}</Badge>
                    ))}
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" loading={saving} onClick={toggleSave}>
                        {saved ? 'Remove Saved Job' : 'Save Job'}
                    </Button>
                    <Button loading={applying} disabled={applied || applying} onClick={applyToJob}>
                        {applied ? 'Applied' : 'Apply Now'}
                    </Button>
                    <Button as="a" href="/applicant/jobs" variant="ghost">Back to Job Search</Button>
                </div>
            </Card>
            <CompanyReviewsPanel
                baseUrl={`/applicant/jobs/${job.id}`}
                reviewSummary={reviewSummary}
                reviews={reviews}
                reviewFilters={reviewFilters}
                publicReviewsUrl={job.companyReviewsUrl}
            />
        </ApplicantLayout>
    );
}
