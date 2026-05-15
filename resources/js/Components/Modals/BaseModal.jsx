import { AnimatePresence, motion } from 'framer-motion';

export default function BaseModal({ open, onClose, title, children, footer }) {
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/50 px-4 py-6 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <div className="flex min-h-full items-center justify-center">
                        <motion.div
                            initial={{ opacity: 0, y: 24, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 12, scale: 0.98 }}
                            onClick={(event) => event.stopPropagation()}
                            className="surface-card flex w-full max-w-2xl max-h-[90vh] flex-col overflow-hidden"
                        >
                            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
                                <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
                                <button type="button" onClick={onClose} className="text-sm text-slate-400">
                                    Close
                                </button>
                            </div>
                            <div className="overflow-y-auto overflow-x-auto px-6 py-5">
                                {children}
                            </div>
                            {footer && <div className="border-t border-slate-100 bg-white px-6 py-4">{footer}</div>}
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
