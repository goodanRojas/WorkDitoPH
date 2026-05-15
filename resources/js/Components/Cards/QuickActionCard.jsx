import Card from '../UI/Card';
import Button from '../UI/Button';

export default function QuickActionCard({ icon: Icon, title, description, actionLabel = 'Open' }) {
    return (
        <Card className="space-y-4 p-5" hover>
            <div className="inline-flex rounded-2xl bg-primary-100 p-3 text-primary-700">
                <Icon className="h-5 w-5" />
            </div>
            <div>
                <h3 className="font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-500">{description}</p>
            </div>
            <Button variant="secondary" size="sm">
                {actionLabel}
            </Button>
        </Card>
    );
}
