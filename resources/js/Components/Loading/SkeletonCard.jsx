export default function SkeletonCard({ className = '' }) {
    return (
        <div className={`animate-pulse rounded-3xl border border-slate-200 bg-white p-6 ${className}`}>
            <div className="h-4 w-24 rounded bg-slate-200" />
            <div className="mt-4 h-7 w-2/3 rounded bg-slate-200" />
            <div className="mt-4 space-y-2">
                <div className="h-4 rounded bg-slate-100" />
                <div className="h-4 w-5/6 rounded bg-slate-100" />
            </div>
        </div>
    );
}
