import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell } from 'lucide-react';
import NotificationDropdown from './NotificationDropdown';
import { useNotificationCenter } from './NotificationCenterProvider';

export default function NotificationBell({ notifications = [], unreadCount = null }) {
    const [open, setOpen] = useState(false);
    const center = useNotificationCenter();
    const [fallbackNotifications, setFallbackNotifications] = useState(notifications);

    useEffect(() => {
        setFallbackNotifications(notifications);
    }, [notifications]);

    const resolvedNotifications = center?.notifications?.length ? center.notifications : fallbackNotifications;
    const resolvedUnreadCount = center?.unreadCount ?? unreadCount ?? resolvedNotifications.filter((notification) => !notification.read).length;

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                className="relative rounded-2xl border border-slate-200 bg-white p-3 text-slate-600 transition hover:bg-slate-50"
            >
                <Bell className="h-5 w-5" />
                {resolvedUnreadCount > 0 && <span className="absolute right-2 top-2 flex h-2.5 w-2.5 rounded-full bg-rose-500" />}
            </button>
            <AnimatePresence>
                {open && (
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
                        <NotificationDropdown notifications={resolvedNotifications} onClose={() => setOpen(false)} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
