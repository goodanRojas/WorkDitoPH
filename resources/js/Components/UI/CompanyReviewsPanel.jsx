import { router } from '@inertiajs/react';
import Card from './Card';
import Select from './Select';
import Pagination from './Pagination';
import ReviewCard from './ReviewCard';
import CompanyRatingSummary from './CompanyRatingSummary';
import Button from './Button';

export default function CompanyReviewsPanel({
    title = 'Company Rating Summary',
    description = 'See recent applicant reviews before applying.',
    baseUrl,
    reviewSummary,
    reviews,
    reviewFilters = {},
    publicReviewsUrl = null,
}) {
    const updateFilters = (updates) => {
        if (!baseUrl) {
            return;
        }

        router.get(baseUrl, {
            ...reviewFilters,
            ...updates,
            page: 1,
        }, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    };

    return (
        <Card className="space-y-5 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{description}</p>
                </div>
                {publicReviewsUrl && (
                    <Button as="a" href={publicReviewsUrl} variant="secondary" size="sm">
                        View Company Reviews
                    </Button>
                )}
            </div>
            <CompanyRatingSummary summary={reviewSummary} />
            <div className="grid gap-3 sm:grid-cols-2">
                <Select value={reviewFilters.sort || 'newest'} onChange={(event) => updateFilters({ sort: event.target.value })}>
                    <option value="newest">Newest reviews</option>
                    <option value="oldest">Oldest reviews</option>
                    <option value="highest">Highest rating</option>
                    <option value="lowest">Lowest rating</option>
                </Select>
                <Select value={reviewFilters.rating || ''} onChange={(event) => updateFilters({ rating: event.target.value })}>
                    <option value="">All star ratings</option>
                    <option value="5">5 stars</option>
                    <option value="4">4 stars</option>
                    <option value="3">3 stars</option>
                    <option value="2">2 stars</option>
                    <option value="1">1 star</option>
                </Select>
            </div>
            <div className="space-y-3">
                {reviews?.data?.length > 0 ? reviews.data.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                )) : (
                    <p className="surface-muted p-4 text-sm text-slate-500">No visible reviews match these filters.</p>
                )}
            </div>
            <Pagination paginator={reviews} />
        </Card>
    );
}
