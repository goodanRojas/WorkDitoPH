import { cn } from '../../utils/cn';

export default function Avatar({ name, src, className = '' }) {
    const initials = name
        ?.split(' ')
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();

    return src ? (
        <img
            src={src}
            alt={name}
            className={cn('h-11 w-11 rounded-2xl object-cover', className)}
        />
    ) : (
        <div
            className={cn(
                'flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-100 text-sm font-semibold text-primary-700',
                className,
            )}
        >
            {initials || 'WD'}
        </div>
    );
}
