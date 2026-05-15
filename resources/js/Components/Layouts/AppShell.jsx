import { useState } from 'react';
import { usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import AppSidebar from '../Navigation/AppSidebar';
import AppTopbar from '../Navigation/AppTopbar';
import MobileSidebar from '../Navigation/MobileSidebar';
import MobileBottomNav from '../Navigation/MobileBottomNav';
import { ToastProvider } from '../Notifications/ToastProvider';
import { NotificationCenterProvider } from '../Notifications/NotificationCenterProvider';

export default function AppShell({
    items,
    current,
    title,
    subtitle,
    userName,
    notifications,
    badge,
    sidebarFooter = null,
    children,
    showBottomNav = false,
}) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { unreadNotificationsCount = 0, recentNotifications = [] } = usePage().props;

    return (
        <ToastProvider>
            <NotificationCenterProvider>
                <div className="flex min-h-screen bg-slate-50">
                    <AppSidebar items={items} current={current} footer={sidebarFooter} />
                    <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} items={items} current={current} footer={sidebarFooter} />
                    <div className="min-w-0 flex-1">
                        <AppTopbar
                            onMenuClick={() => setMobileOpen(true)}
                            title={title}
                            subtitle={subtitle}
                            userName={userName}
                            notifications={notifications?.length ? notifications : recentNotifications}
                            unreadNotificationsCount={unreadNotificationsCount}
                            badge={badge}
                        />
                        <motion.main
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="section-shell space-y-6 py-6 pb-24 xl:pb-6"
                        >
                            {children}
                        </motion.main>
                    </div>
                    {showBottomNav && <MobileBottomNav items={items} current={current} />}
                </div>
            </NotificationCenterProvider>
        </ToastProvider>
    );
}
