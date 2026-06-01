import { Bell, BriefcaseBusiness, Building2, CheckCircle2, CreditCard, ShieldCheck, Star } from 'lucide-react';
import { cn } from '../../utils/cn';

const icons = {
    application: BriefcaseBusiness,
    job_post_review: BriefcaseBusiness,
    review: Star,
    approval: CheckCircle2,
    verification: ShieldCheck,
    billing: CreditCard,
    announcement: Building2,
};

export default function NotificationItem({ notification, compact = false, onClick = null, action = null }) {
    const Icon = icons[notification.type] || Bell;

    return (
        <div
            role={onClick ? 'button' : undefined}
            tabIndex={onClick ? 0 : undefined}
            onClick={onClick || undefined}
            onKeyDown={onClick ? (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onClick();
                }
            } : undefined}
            className={cn(
                'flex gap-3 rounded-2xl p-3 transition',
                onClick && 'cursor-pointer hover:bg-slate-50',
                notification.read ? 'bg-white' : 'bg-primary-50/80',
                !compact && 'border border-slate-100',
            )}
        >
            <div className="rounded-2xl bg-white p-2 shadow-sm">
                <Icon className="h-4 w-4 text-primary-600" />
            </div>
            <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-900">{notification.title}</p>
                    {!notification.read && <span className="mt-1 h-2 w-2 rounded-full bg-primary-500" />}
                </div>
                <p className="mt-1 text-sm text-slate-500">{notification.message}</p>
                <p className="mt-2 text-xs font-medium text-slate-400">{notification.timeAgo}</p>
                {action}
            </div>
        </div>
    );
}
