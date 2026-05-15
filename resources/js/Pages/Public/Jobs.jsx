import { router } from '@inertiajs/react';
import { useState } from 'react';
import PublicLayout from '../../Components/Layouts/PublicLayout';
import SearchBar from '../../Components/UI/SearchBar';
import FilterPanel from '../../Components/UI/FilterPanel';
import JobCard from '../../Components/Cards/JobCard';
import Pagination from '../../Components/UI/Pagination';
import PageHeader from '../../Components/UI/PageHeader';

export default function Jobs({ jobs, categories = [], filters = {} }) {
    const [form, setForm] = useState({
        keyword: filters.keyword || '',
        location: filters.location || 'Southern Leyte',
        category: filters.category || '',
        employment_type: filters.employment_type || '',
        work_setup: filters.work_setup || '',
    });

    const submitFilters = () => {
        router.get('/jobs', form, { preserveState: true, replace: true });
    };

    return (
        <PublicLayout>
            <div className="section-shell space-y-6 py-10">
                <PageHeader title="Browse Jobs" description="Search public job listings across Southern Leyte." />
                <SearchBar
                    keyword={form.keyword}
                    location={form.location}
                    onKeywordChange={(event) => setForm((current) => ({ ...current, keyword: event.target.value }))}
                    onLocationChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))}
                    onSubmit={submitFilters}
                />
                <div className="grid gap-6 lg:grid-cols-[0.32fr_0.68fr]">
                    <FilterPanel
                        filters={form}
                        categories={categories}
                        onChange={(key, value) => setForm((current) => ({ ...current, [key]: value }))}
                        onSubmit={submitFilters}
                    />
                    <div className="space-y-4">
                        {jobs.data.map((job) => (
                            <JobCard key={job.id} job={job} detailsHref={`/jobs/${job.id}`} showSave={false} showApply={false} />
                        ))}
                        <Pagination paginator={jobs} />
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
