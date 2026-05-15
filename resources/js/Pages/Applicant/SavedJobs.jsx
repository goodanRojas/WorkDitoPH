import ApplicantLayout from '../../Components/Layouts/ApplicantLayout';
import PageHeader from '../../Components/UI/PageHeader';
import JobCard from '../../Components/Cards/JobCard';
import Pagination from '../../Components/UI/Pagination';
import EmptyState from '../../Components/UI/EmptyState';

export default function SavedJobs({ savedJobs }) {
    const items = savedJobs?.data || [];

    return (
        <ApplicantLayout current="Saved Jobs" title="Saved Jobs" subtitle="Review the roles you bookmarked for later">
            <PageHeader title="Saved Jobs" description="Return to your bookmarked jobs and apply when you are ready." />
            {items.length > 0 ? (
                <div className="space-y-4">
                    {items.map((job) => (
                        <JobCard
                            key={job.id}
                            job={job}
                            detailsHref={`/applicant/jobs/${job.id}`}
                        />
                    ))}
                    <Pagination paginator={savedJobs} />
                </div>
            ) : (
                <EmptyState
                    title="No saved jobs yet."
                    description="Bookmark interesting roles from the job search page so you can come back to them quickly."
                />
            )}
        </ApplicantLayout>
    );
}
