import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function Card({ className, children, hover = false }) {
    return (
        <motion.div
            whileHover={hover ? { y: -3 } : undefined}
            className={cn('surface-card p-6', className)}
        >
            {children}
        </motion.div>
    );
}
