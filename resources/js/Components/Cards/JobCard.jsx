import { router, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { MapPin, Bookmark, BriefcaseBusiness } from 'lucide-react';
import Card from '../UI/Card';
import Button from '../UI/Button';
import Badge from '../UI/Badge';
import SalaryRange from '../UI/SalaryRange';
import JobTypeBadge from '../UI/JobTypeBadge';

export default function JobCard({
    job,
    onSelect,
    compact = false,
    detailsHref = null,
    showSave = true,
    showApply = true,
    applyLabel = 'Apply',
    saveUrl = null,
    unsaveUrl = null,
    applyUrl = null,
    onJobStateChange = null,
}) {
    const [saved, setSaved] = useState(Boolean(job.saved));
    const [applied, setApplied] = useState(Boolean(job.applied));
    const [saving, setSaving] = useState(false);
    const [applying, setApplying] = useState(false);

    useEffect(() => {
        setSaved(Boolean(job.saved));
        setApplied(Boolean(job.applied));
    }, [job.saved, job.applied, job.id]);

    const resolvedSaveUrl = saveUrl || `/applicant/jobs/${job.id}/save`;
    const resolvedUnsaveUrl = unsaveUrl || `/applicant/jobs/${job.id}/save`;
    const resolvedApplyUrl = applyUrl || `/applicant/jobs/${job.id}/apply`;

    const toggleSave = () => {
        if (saving) {
            return;
        }

        setSaving(true);

        if (saved) {
            router.delete(resolvedUnsaveUrl, {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    setSaved(false);
                    onJobStateChange?.(job.id, { saved: false });
                },
                onFinish: () => setSaving(false),
            });

            return;
        }

        router.post(resolvedSaveUrl, {}, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                setSaved(true);
                onJobStateChange?.(job.id, { saved: true });
            },
            onFinish: () => setSaving(false),
        });
    };

    const applyToJob = () => {
        if (applying || applied) {
            return;
        }

        setApplying(true);

        router.post(resolvedApplyUrl, {}, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                setApplied(true);
                onJobStateChange?.(job.id, { applied: true });
            },
            onFinish: () => setApplying(false),
        });
    };

    return (
        <Card className="space-y-4 p-5" hover>
            <div className="flex items-start justify-between gap-4">
                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-slate-900">{job.title}</h3>
                        {job.featured && <Badge tone="green">Featured</Badge>}
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-600">{job.company}</p>
                </div>
                {showSave && (
                    <button
                        type="button"
                        onClick={toggleSave}
                        disabled={saving}
                        className={`rounded-2xl border p-2 transition ${saved ? 'border-primary-200 bg-primary-50 text-primary-600' : 'border-slate-200 text-slate-500'} ${saving ? 'cursor-not-allowed opacity-70' : ''}`}
                    >
                        <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                    </button>
                )}
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary-600" />
                    {job.municipality}
                </span>
                <span className="inline-flex items-center gap-2">
                    <BriefcaseBusiness className="h-4 w-4 text-primary-600" />
                    {job.category}
                </span>
            </div>
            <JobTypeBadge employmentType={job.employmentType} workSetup={job.workSetup} />
            <SalaryRange min={job.salaryMin} max={job.salaryMax} type={job.salaryType} />
            {!compact && <p className="line-clamp-3 text-sm text-slate-500">{job.description}</p>}
            {job.matchReasons?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {job.matchReasons.slice(0, 3).map((reason) => (
                        <Badge key={reason} tone="blue">
                            {reason}
                        </Badge>
                    ))}
                </div>
            )}
            <div className="flex flex-wrap gap-2">
                {job.skills.slice(0, 3).map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-400">Posted {job.postedAt}</p>
                <div className="flex gap-2">
                    {detailsHref ? (
                        <Button as={Link} href={detailsHref} variant="secondary" size="sm">
                            View Details
                        </Button>
                    ) : (
                        <Button variant="secondary" size="sm" onClick={() => onSelect?.({ ...job, saved, applied })}>
                            View Details
                        </Button>
                    )}
                    {showApply && (
                        <Button size="sm" loading={applying} disabled={applied || applying} onClick={applyToJob}>
                            {applied ? 'Applied' : applyLabel}
                        </Button>
                    )}
                </div>
            </div>
        </Card>
    );
}
