import { Inbox } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
    title,
    description,
    actionLabel,
    onAction,
    icon: Icon = Inbox,
}) {
    return (
        <div className="surface-muted flex flex-col items-center justify-center gap-4 p-10 text-center">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
                <Icon className="h-8 w-8 text-primary-600" />
            </div>
            <div className="space-y-1">
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <p className="max-w-md text-sm text-slate-500">{description}</p>
            </div>
            {actionLabel && <Button onClick={onAction}>{actionLabel}</Button>}
        </div>
    );
}
