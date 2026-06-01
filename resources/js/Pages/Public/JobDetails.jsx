import PublicLayout from '../../Components/Layouts/PublicLayout';
import Card from '../../Components/UI/Card';
import Button from '../../Components/UI/Button';
import SalaryRange from '../../Components/UI/SalaryRange';
import Badge from '../../Components/UI/Badge';
import CompanyReviewsPanel from '../../Components/UI/CompanyReviewsPanel';

export default function JobDetails({ selectedJob, reviewSummary = null, reviews = null, reviewFilters = {} }) {
    if (!selectedJob) {
        return (
            <PublicLayout>
                <div className="section-shell py-10">
                    <Card className="p-6">
                        <p className="text-sm text-slate-500">This job is not available right now.</p>
                    </Card>
                </div>
            </PublicLayout>
        );
    }

    return (
        <PublicLayout>
            <div className="section-shell py-10">
                <Card className="space-y-5 p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-semibold text-slate-900">{selectedJob.title}</h1>
                            <p className="mt-2 text-sm font-medium text-slate-600">{selectedJob.company}</p>
                            <p className="mt-1 text-sm text-slate-500">{selectedJob.municipality}, {selectedJob.province}</p>
                        </div>
                        <Badge tone="green">{selectedJob.status}</Badge>
                    </div>
                    <SalaryRange min={selectedJob.salaryMin} max={selectedJob.salaryMax} type={selectedJob.salaryType} />
                    <div>
                        <h3 className="font-semibold text-slate-900">Description</h3>
                        <p className="mt-2 text-sm text-slate-500">{selectedJob.description}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-900">Qualifications</h3>
                        <p className="mt-2 text-sm text-slate-500">{selectedJob.qualifications}</p>
                    </div>
                    <div className="flex gap-3">
                        <Button as="a" href="/login">Login to Apply</Button>
                        <Button as="a" href="/jobs" variant="secondary">Back to Jobs</Button>
                    </div>
                </Card>
                <div className="mt-6">
                    <CompanyReviewsPanel
                        baseUrl={`/jobs/${selectedJob.id}`}
                        reviewSummary={reviewSummary}
                        reviews={reviews}
                        reviewFilters={reviewFilters}
                        publicReviewsUrl={selectedJob.companyReviewsUrl}
                    />
                </div>
            </div>
        </PublicLayout>
    );
}
