import { motion } from 'framer-motion';
import LoadingSpinner from './LoadingSpinner';

export default function PageLoader({ label = 'Loading page' }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex min-h-[40vh] flex-col items-center justify-center gap-4"
        >
            <LoadingSpinner className="h-10 w-10" />
            <p className="text-sm text-slate-500">{label}</p>
        </motion.div>
    );
}
