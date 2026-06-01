import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../utils/cn';

const sizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-7 w-7',
};

export default function StarRating({ rating = 0, editable = false, size = 'md', onChange = null, className = '' }) {
    const [hoveredRating, setHoveredRating] = useState(0);
    const displayRating = hoveredRating || Number(rating) || 0;

    return (
        <div className={cn('inline-flex items-center gap-1', className)}>
            {[1, 2, 3, 4, 5].map((star) => {
                const active = star <= Math.round(displayRating);

                return (
                    <button
                        key={star}
                        type="button"
                        className={cn(
                            'text-slate-300 transition',
                            active && 'text-amber-400',
                            editable && 'cursor-pointer hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                            !editable && 'cursor-default',
                        )}
                        onMouseEnter={() => editable && setHoveredRating(star)}
                        onMouseLeave={() => editable && setHoveredRating(0)}
                        onClick={() => editable && onChange?.(star)}
                        disabled={!editable}
                        aria-label={`${star} star${star === 1 ? '' : 's'}`}
                    >
                        <Star className={cn(sizes[size] || sizes.md, active && 'fill-current')} />
                    </button>
                );
            })}
        </div>
    );
}
