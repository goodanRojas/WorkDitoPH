import { router } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../Components/Layouts/AdminLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Input from '../../Components/UI/Input';
import Select from '../../Components/UI/Select';
import Button from '../../Components/UI/Button';
import Card from '../../Components/UI/Card';
import Badge from '../../Components/UI/Badge';
import Pagination from '../../Components/UI/Pagination';
import ReviewCard from '../../Components/UI/ReviewCard';
import ConfirmModal from '../../Components/Modals/ConfirmModal';

export default function AdminCompanyReviews({ reviews, filters = {} }) {
    const [search, setSearch] = useState(filters.search || '');
    const [processingId, setProcessingId] = useState(null);
    const [reviewToDelete, setReviewToDelete] = useState(null);

    const runSearch = (nextFilters = {}) => {
        router.get('/admin/reviews', {
            ...filters,
            ...nextFilters,
        }, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const submitSearch = (event) => {
        event.preventDefault();
        runSearch({ search, page: 1 });
    };

    const resetSearch = () => {
        setSearch('');
        runSearch({ search: '', rating: '', visibility: '', page: 1 });
    };

    const toggleVisibility = (review) => {
        setProcessingId(`visibility:${review.id}`);
        router.patch(`/admin/reviews/${review.id}`, {
            is_hidden: !review.isHidden,
        }, {
            preserveScroll: true,
            onFinish: () => setProcessingId(null),
        });
    };

    const confirmDelete = () => {
        if (!reviewToDelete) {
            return;
        }

        setProcessingId(`delete:${reviewToDelete.id}`);
        router.delete(`/admin/reviews/${reviewToDelete.id}`, {
            preserveScroll: true,
            onSuccess: () => setReviewToDelete(null),
            onFinish: () => setProcessingId(null),
        });
    };

    return (
        <AdminLayout current="Reviews" title="Review Moderation" subtitle="Moderate company ratings and applicant comments">
            <PageHeader title="Company Reviews" description="Search, filter, hide, or remove inappropriate company reviews." />
            <form className="grid gap-4 md:grid-cols-[1.4fr_0.7fr_0.8fr_auto]" onSubmit={submitSearch}>
                <Input
                    placeholder="Search company, job, applicant, or comment..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
                <Select value={filters.rating || ''} onChange={(event) => runSearch({ rating: event.target.value, page: 1 })}>
                    <option value="">All ratings</option>
                    <option value="5">5 stars</option>
                    <option value="4">4 stars</option>
                    <option value="3">3 stars</option>
                    <option value="2">2 stars</option>
                    <option value="1">1 star</option>
                </Select>
                <Select value={filters.visibility || ''} onChange={(event) => runSearch({ visibility: event.target.value, page: 1 })}>
                    <option value="">All visibility</option>
                    <option value="visible">Visible</option>
                    <option value="hidden">Hidden</option>
                </Select>
                <div className="flex gap-2">
                    <Button type="submit" size="sm">Search</Button>
                    <Button type="button" variant="secondary" size="sm" onClick={resetSearch}>
                        Clear
                    </Button>
                </div>
            </form>

            <Card className="space-y-4 p-6">
                {reviews.data.length > 0 ? reviews.data.map((review) => (
                    <ReviewCard
                        key={review.id}
                        review={review}
                        showCompany
                        actions={(
                            <div className="flex flex-wrap items-center justify-end gap-2">
                                <Badge tone={review.isHidden ? 'amber' : 'green'}>{review.statusLabel}</Badge>
                                <Button
                                    size="sm"
                                    variant="secondary"
                                    loading={processingId === `visibility:${review.id}`}
                                    onClick={() => toggleVisibility(review)}
                                >
                                    {review.isHidden ? 'Restore' : 'Hide'}
                                </Button>
                                <Button
                                    size="sm"
                                    variant="danger"
                                    loading={processingId === `delete:${review.id}`}
                                    onClick={() => setReviewToDelete(review)}
                                >
                                    Remove
                                </Button>
                            </div>
                        )}
                    />
                )) : (
                    <p className="surface-muted p-4 text-sm text-slate-500">No reviews found.</p>
                )}
            </Card>
            <Pagination paginator={reviews} />

            <ConfirmModal
                open={Boolean(reviewToDelete)}
                onClose={() => setReviewToDelete(null)}
                title="Remove review"
                description={`Remove this review for ${reviewToDelete?.companyName || 'this company'}? It will be removed from public views.`}
                confirmLabel="Remove"
                onConfirm={confirmDelete}
                confirmLoading={processingId === `delete:${reviewToDelete?.id}`}
            />
        </AdminLayout>
    );
}
