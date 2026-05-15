import { motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';

export default function Toast({ toast, onClose }) {
    const Icon = toast.type === 'success' ? CheckCircle2 : Info;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            className="surface-card flex w-full max-w-sm items-start gap-3 p-4"
        >
            <div className="rounded-2xl bg-primary-100 p-2">
                <Icon className="h-5 w-5 text-primary-700" />
            </div>
            <div className="flex-1">
                <p className="font-semibold text-slate-900">{toast.title}</p>
                {toast.message && <p className="mt-1 text-sm text-slate-500">{toast.message}</p>}
            </div>
            <button type="button" onClick={() => onClose(toast.id)} className="text-sm text-slate-400">
                Close
            </button>
        </motion.div>
    );
}
