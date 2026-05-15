export default function SkeletonTable() {
    return (
        <div className="animate-pulse space-y-3 rounded-3xl border border-slate-200 bg-white p-6">
            {[...Array(5)].map((_, index) => (
                <div key={index} className="grid grid-cols-4 gap-3">
                    {[...Array(4)].map((__, column) => (
                        <div key={column} className="h-4 rounded bg-slate-100" />
                    ))}
                </div>
            ))}
        </div>
    );
}
