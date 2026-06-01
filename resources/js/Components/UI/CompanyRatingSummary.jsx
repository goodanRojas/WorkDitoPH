import StarRating from './StarRating';

export default function CompanyRatingSummary({ summary = null }) {
    const resolvedSummary = summary || { average: 0, averageLabel: '0.0', total: 0, breakdown: [] };

    return (
        <div className="grid gap-5 md:grid-cols-[0.45fr_0.55fr]">
            <div>
                <div className="flex items-center gap-3">
                    <p className="text-4xl font-semibold text-slate-900">{resolvedSummary.averageLabel}</p>
                    <div>
                        <StarRating rating={resolvedSummary.average} />
                        <p className="mt-1 text-sm text-slate-500">Based on {resolvedSummary.total} review{resolvedSummary.total === 1 ? '' : 's'}</p>
                    </div>
                </div>
            </div>
            <div className="space-y-2">
                {(resolvedSummary.breakdown || []).map((item) => (
                    <div key={item.rating} className="grid grid-cols-[3rem_1fr_2.5rem] items-center gap-3 text-xs text-slate-500">
                        <span>{item.rating} stars</span>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                            <div
                                className="h-full rounded-full bg-primary-500"
                                style={{ width: `${item.percentage || 0}%` }}
                            />
                        </div>
                        <span className="text-right">{item.count}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
