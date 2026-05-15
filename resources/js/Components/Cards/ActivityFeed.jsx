import Card from '../UI/Card';

export default function ActivityFeed({ items = [] }) {
    return (
        <Card className="space-y-4 p-5">
            <h3 className="text-lg font-semibold text-slate-900">Activity Feed</h3>
            <div className="space-y-4">
                {items.map((item) => (
                    <div key={item.title} className="flex gap-3">
                        <div className="mt-1 h-2.5 w-2.5 rounded-full bg-primary-500" />
                        <div>
                            <p className="font-medium text-slate-800">{item.title}</p>
                            <p className="text-sm text-slate-500">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
}
