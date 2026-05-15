import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import LoadingSpinner from '../Loading/LoadingSpinner';

const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 focus-visible:ring-primary-500',
    secondary: 'bg-secondary-600 text-white hover:bg-secondary-700 focus-visible:ring-secondary-500',
    ghost: 'bg-transparent text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-300',
    success: 'bg-success-600 text-white hover:bg-success-700 focus-visible:ring-success-500',
    danger: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500',
};

const sizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-11 px-4 text-sm',
    lg: 'h-12 px-5 text-base',
};

const Button = forwardRef(function Button(
    {
        as: Component = motion.button,
        className,
        children,
        variant = 'primary',
        size = 'md',
        loading = false,
        type = 'button',
        ...props
    },
    ref,
) {
    return (
        <Component
            {...(Component === motion.button ? { whileHover: { y: -1 }, whileTap: { scale: 0.99 } } : {})}
            ref={ref}
            type={type}
            className={cn(
                'inline-flex items-center justify-center gap-2 rounded-2xl font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
                variants[variant],
                sizes[size],
                className,
            )}
            disabled={loading || props.disabled}
            {...props}
        >
            {loading && <LoadingSpinner className="h-4 w-4 border-2 border-white/30 border-t-white" />}
            {children}
        </Component>
    );
});

export default Button;
