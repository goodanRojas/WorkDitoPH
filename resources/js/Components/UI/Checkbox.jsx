import { cn } from '../../utils/cn';

export default function Checkbox({ className, label, ...props }) {
    const input = (
        <input
            type="checkbox"
            className={cn(
                'rounded border-slate-300 text-primary-600 shadow-sm focus:ring-primary-500',
                className,
            )}
            {...props}
        />
    );

    if (!label) {
        return input;
    }

    return (
        <label className="flex items-center gap-3 text-sm text-slate-600">
            {input}
            <span>{label}</span>
        </label>
    );
}
