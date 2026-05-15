import { cn } from '../../utils/cn';

export default function Badge({ className, children, tone = 'slate' }) {
    const tones = {
        slate: 'bg-slate-100 text-slate-700',
        blue: 'bg-secondary-100 text-secondary-700',
        green: 'bg-success-100 text-success-700',
        amber: 'bg-amber-100 text-amber-700',
        rose: 'bg-rose-100 text-rose-700',
        purple: 'bg-primary-100 text-primary-700',
    };

    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
                tones[tone],
                className,
            )}
        >
            {children}
        </span>
    );
}
