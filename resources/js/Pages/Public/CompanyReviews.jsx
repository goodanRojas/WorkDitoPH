import PublicLayout from '../../Components/Layouts/PublicLayout';
import PageHeader from '../../Components/UI/PageHeader';
import CompanyReviewsPanel from '../../Components/UI/CompanyReviewsPanel';
import Card from '../../Components/UI/Card';
import Badge from '../../Components/UI/Badge';

export default function CompanyReviews({ company, reviewSummary = null, reviews = null, reviewFilters = {} }) {
    return (
        <PublicLayout>
            <div className="section-shell space-y-6 py-10">
                <PageHeader
                    title={company?.companyName || 'Company Reviews'}
                    description={company?.companyDescription || 'Applicant reviews and company reputation details.'}
                />
                <Card className="flex flex-wrap items-center justify-between gap-4 p-6">
                    <div>
                        <p className="text-sm font-semibold text-slate-900">{company?.businessType || 'Employer'}</p>
                        <p className="mt-1 text-sm text-slate-500">{company?.municipality}, {company?.province}</p>
                    </div>
                    <Badge tone={company?.verificationStatusRaw === 'verified' ? 'green' : 'amber'}>
                        {company?.verificationStatus || 'Pending'} Verification
                    </Badge>
                </Card>
                <CompanyReviewsPanel
                    title="Company Reviews"
                    description="Read applicant experiences from hired jobs connected to this company."
                    baseUrl={company?.reviewsUrl}
                    reviewSummary={reviewSummary}
                    reviews={reviews}
                    reviewFilters={reviewFilters}
                />
            </div>
        </PublicLayout>
    );
}
