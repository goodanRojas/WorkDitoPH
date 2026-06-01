import {
    Bell,
    CreditCard,
    FileCheck2,
    FileSearch2,
    LayoutDashboard,
    LogOut,
    Settings,
    Star,
    Users,
} from 'lucide-react';
import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppShell from './AppShell';
import Badge from '../UI/Badge';
import Button from '../UI/Button';

const items = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard', match: ['admin.dashboard'] },
    { label: 'Users', icon: Users, href: '/admin/users', match: ['admin.users'] },
    { label: 'Job Posts', icon: FileSearch2, href: '/admin/job-posts/pending', match: ['admin.job-posts'] },
    { label: 'Verifications', icon: FileCheck2, href: '/admin/employers/verifications', match: ['admin.verifications', 'admin.employers.verifications'] },
    { label: 'Subscriptions', icon: CreditCard, href: '/admin/subscriptions', match: ['admin.subscriptions', 'admin.subscription-payments'] },
    { label: 'Reviews', icon: Star, href: '/admin/reviews', match: ['admin.reviews'] },
    { label: 'Notifications', icon: Bell, href: '/admin/notifications', match: ['admin.notifications'] },
    { label: 'Settings', icon: Settings, href: '/admin/settings', match: ['admin.settings'] },
];

export default function AdminLayout({ current, title, subtitle, children }) {
    const { auth, recentNotifications = [] } = usePage().props;
    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogout = () => {
        setLoggingOut(true);
        router.post('/logout', {}, {
            onFinish: () => setLoggingOut(false),
        });
    };

    return (
        <AppShell
            items={items}
            current={current}
            title={title}
            subtitle={subtitle}
            userName={auth?.profile?.display_name || auth?.user?.name || 'Admin'}
            notifications={recentNotifications}
            badge={<Badge tone="purple">System Admin</Badge>}
            sidebarFooter={(
                <Button type="button" variant="ghost" className="w-full justify-start" onClick={handleLogout} loading={loggingOut}>
                    <LogOut className="h-4 w-4" />
                    Logout
                </Button>
            )}
            showBottomNav
        >
            {children}
        </AppShell>
    );
}
