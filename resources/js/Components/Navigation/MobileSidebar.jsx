import { AnimatePresence, motion } from 'framer-motion';
import { Link, usePage } from '@inertiajs/react';
import { cn } from '../../utils/cn';
import { isNavigationItemActive } from '../../utils/navigation';

export default function MobileSidebar({ open, onClose, items = [], current = '', footer = null }) {
    const { currentRouteName } = usePage().props;

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-40 bg-slate-950/50 xl:hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="h-full w-72 bg-white p-6"
                        initial={{ x: -40 }}
                        animate={{ x: 0 }}
                        exit={{ x: -40 }}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex h-full flex-col">
                            <div className="space-y-2">
                                {items.map((item) => {
                                    const isActive = isNavigationItemActive(item, currentRouteName, current);

                                    return (
                                        <Link
                                            key={item.label}
                                            href={item.href || '#'}
                                            className={cn(
                                                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium hover:bg-slate-100',
                                                isActive ? 'bg-primary-50 text-primary-700' : 'text-slate-700',
                                            )}
                                        >
                                            <item.icon className="h-4 w-4" />
                                            {item.label}
                                        </Link>
                                    );
                                })}
                            </div>
                            {footer && <div className="mt-auto pt-6">{footer}</div>}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
