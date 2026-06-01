import Badge from './Badge';
import StarRating from './StarRating';

export default function ReviewCard({ review, showCompany = false, showJob = true, actions = null }) {
    if (!review) {
        return null;
    }

    return (
        <div className="surface-muted space-y-3 p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <StarRating rating={review.rating} size="sm" />
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-slate-900">{review.applicantName}</p>
                        {review.isHidden && <Badge tone="amber">Hidden</Badge>}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{review.createdAt}</p>
                </div>
                {actions}
            </div>
            {showCompany && <p className="text-sm font-medium text-slate-700">{review.companyName}</p>}
            {showJob && review.jobTitle && <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">{review.jobTitle}</p>}
            {review.comment ? (
                <p className="text-sm leading-6 text-slate-600">"{review.comment}"</p>
            ) : (
                <p className="text-sm text-slate-400">No written comment.</p>
            )}
        </div>
    );
}
