import { router } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import ApplicantLayout from '../../Components/Layouts/ApplicantLayout';
import SearchBar from '../../Components/UI/SearchBar';
import FilterPanel from '../../Components/UI/FilterPanel';
import JobCard from '../../Components/Cards/JobCard';
import Card from '../../Components/UI/Card';
import Button from '../../Components/UI/Button';
import Badge from '../../Components/UI/Badge';
import Pagination from '../../Components/UI/Pagination';
import PageHeader from '../../Components/UI/PageHeader';
import JobDetailsModal from '../../Components/Modals/JobDetailsModal';
import SalaryRange from '../../Components/UI/SalaryRange';
import Select from '../../Components/UI/Select';

export default function ApplicantJobSearch({ jobs, categories = [], filters = {}, selectedJob: initialSelectedJob = null, searchMeta = {} }) {
    const [selectedJob, setSelectedJob] = useState(initialSelectedJob || jobs.data[0] || null);
    const [modalOpen, setModalOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [applying, setApplying] = useState(false);
    const [form, setForm] = useState({
        keyword: filters.keyword || '',
        location: filters.location || 'Southern Leyte',
        category: filters.category || '',
        employment_type: filters.employment_type || '',
        work_setup: filters.work_setup || '',
        sort: filters.sort || 'relevance',
    });

    const handleSelectJob = (job) => {
        setSelectedJob(job);
        if (window.innerWidth < 1024) {
            setModalOpen(true);
        }
    };

    useEffect(() => {
        setSelectedJob(initialSelectedJob || jobs.data[0] || null);
    }, [initialSelectedJob, jobs.data]);

    const resolvedSelectedJob = useMemo(() => selectedJob || jobs.data[0] || null, [selectedJob, jobs.data]);

    const syncSelectedJob = (updates) => {
        setSelectedJob((current) => (current ? { ...current, ...updates } : current));
    };

    const syncJobState = (jobId, updates) => {
        setSelectedJob((current) => (
            current && current.id === jobId
                ? { ...current, ...updates }
                : current
        ));
    };

    const submitFilters = () => {
        router.get('/applicant/jobs', form, { preserveState: true, preserveScroll: true, replace: true });
    };

    const toggleSave = () => {
        if (!resolvedSelectedJob || saving) {
            return;
        }

        setSaving(true);

        if (resolvedSelectedJob.saved) {
            router.delete(`/applicant/jobs/${resolvedSelectedJob.id}/save`, {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => syncSelectedJob({ saved: false }),
                onFinish: () => setSaving(false),
            });

            return;
        }

        router.post(`/applicant/jobs/${resolvedSelectedJob.id}/save`, {}, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => syncSelectedJob({ saved: true }),
            onFinish: () => setSaving(false),
        });
    };

    const applyToJob = () => {
        if (!resolvedSelectedJob || resolvedSelectedJob.applied || applying) {
            return;
        }

        setApplying(true);

        router.post(`/applicant/jobs/${resolvedSelectedJob.id}/apply`, {}, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => syncSelectedJob({ applied: true }),
            onFinish: () => setApplying(false),
        });
    };

    return (
        <ApplicantLayout current="Find Jobs" title="Find Jobs" subtitle="Search and compare local roles">
            <PageHeader title="Job Search" description="Explore openings across Maasin City, Sogod, Bontoc, and more." />
            <SearchBar
                keyword={form.keyword}
                location={form.location}
                onKeywordChange={(event) => setForm((current) => ({ ...current, keyword: event.target.value }))}
                onLocationChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))}
                onSubmit={submitFilters}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                    <p className="text-sm font-medium text-slate-700">
                        {jobs.total > 0 ? `${jobs.total} matching opportunities` : 'No matching opportunities yet'}
                    </p>
                    {searchMeta.message && <p className="text-sm text-primary-700">{searchMeta.message}</p>}
                </div>
                <div className="w-full max-w-xs">
                    <Select
                        value={form.sort}
                        onChange={(event) => {
                            const sort = event.target.value;
                            const nextForm = { ...form, sort };
                            setForm(nextForm);
                            router.get('/applicant/jobs', nextForm, {
                                preserveState: true,
                                preserveScroll: true,
                                replace: true,
                            });
                        }}
                    >
                        <option value="relevance">Sort: Best Match</option>
                        <option value="newest">Sort: Newest</option>
                        <option value="salary_high">Sort: Highest Salary</option>
                        <option value="salary_low">Sort: Lowest Salary</option>
                    </Select>
                </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-[0.34fr_0.66fr] xl:grid-cols-[0.26fr_0.74fr]">
                <div className="space-y-6">
                    <FilterPanel
                        filters={form}
                        categories={categories}
                        onChange={(key, value) => setForm((current) => ({ ...current, [key]: value }))}
                        onSubmit={submitFilters}
                    />
                </div>
                <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
                    <div className="space-y-4">
                        {jobs.data.length > 0 ? jobs.data.map((job) => (
                            <JobCard key={job.id} job={job} onSelect={handleSelectJob} compact onJobStateChange={syncJobState} />
                        )) : (
                            <Card className="space-y-3 p-8 text-center">
                                <h3 className="text-xl font-semibold text-slate-900">No jobs found</h3>
                                <p className="text-sm text-slate-500">Try adjusting your keyword, location, or filters.</p>
                                <div className="flex justify-center">
                                    <Button onClick={() => router.get('/applicant/jobs', { location: 'Southern Leyte', sort: 'relevance' })}>
                                        Find Jobs
                                    </Button>
                                </div>
                            </Card>
                        )}
                        <Pagination paginator={jobs} />
                    </div>
                    {resolvedSelectedJob && (
                        <Card className="sticky top-28 hidden h-fit space-y-4 p-6 xl:block">
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <h3 className="text-2xl font-semibold text-slate-900">{resolvedSelectedJob.title}</h3>
                                    <p className="mt-2 text-sm font-medium text-slate-600">{resolvedSelectedJob.company}</p>
                                </div>
                                <Badge tone="green">{resolvedSelectedJob.status}</Badge>
                            </div>
                            {resolvedSelectedJob.matchReasons?.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {resolvedSelectedJob.matchReasons.map((reason) => (
                                        <Badge key={reason} tone="blue">{reason}</Badge>
                                    ))}
                                </div>
                            )}
                            <p className="text-sm text-slate-500">{resolvedSelectedJob.municipality}, {resolvedSelectedJob.province}</p>
                            <SalaryRange min={resolvedSelectedJob.salaryMin} max={resolvedSelectedJob.salaryMax} type={resolvedSelectedJob.salaryType} />
                            <div>
                                <h4 className="font-semibold text-slate-900">Description</h4>
                                <p className="mt-2 text-sm text-slate-500">{resolvedSelectedJob.description}</p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-900">Qualifications</h4>
                                <p className="mt-2 text-sm text-slate-500">{resolvedSelectedJob.qualifications}</p>
                            </div>
                            <div className="flex gap-3">
                                <Button className="flex-1" loading={applying} disabled={resolvedSelectedJob.applied || applying} onClick={applyToJob}>
                                    {resolvedSelectedJob.applied ? 'Applied' : 'Apply'}
                                </Button>
                                <Button variant="secondary" className="flex-1" loading={saving} onClick={toggleSave}>
                                    {resolvedSelectedJob.saved ? 'Saved' : 'Save Job'}
                                </Button>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
            <JobDetailsModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                job={resolvedSelectedJob}
                onToggleSave={toggleSave}
                onApply={applyToJob}
                saving={saving}
                applying={applying}
            />
        </ApplicantLayout>
    );
}
