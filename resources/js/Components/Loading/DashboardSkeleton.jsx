import SkeletonCard from './SkeletonCard';

export default function DashboardSkeleton() {
    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {[...Array(4)].map((_, index) => (
                    <SkeletonCard key={index} className="h-40" />
                ))}
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
                <SkeletonCard className="h-96" />
                <SkeletonCard className="h-96" />
            </div>
        </div>
    );
}
