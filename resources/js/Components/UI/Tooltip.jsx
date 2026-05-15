import { cn } from '../../utils/cn';

export default function Tooltip({ label, children, className }) {
    return (
        <div className={cn('group relative inline-flex', className)}>
            {children}
            <div className="pointer-events-none absolute -top-10 left-1/2 hidden -translate-x-1/2 rounded-xl bg-slate-900 px-3 py-2 text-xs text-white shadow-lg group-hover:block">
                {label}
            </div>
        </div>
    );
}
