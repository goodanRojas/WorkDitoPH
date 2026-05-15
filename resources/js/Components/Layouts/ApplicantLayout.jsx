import {
    Bell,
    Bookmark,
    BriefcaseBusiness,
    LayoutDashboard,
    LogOut,
    Search,
    Settings,
    UserCircle2,
} from 'lucide-react';
import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppShell from './AppShell';
import Badge from '../UI/Badge';
import Button from '../UI/Button';

const items = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/applicant/dashboard', match: ['applicant.dashboard'] },
    { label: 'Find Jobs', icon: Search, href: '/applicant/jobs', match: ['applicant.jobs.index', 'applicant.jobs.show'] },
    { label: 'Saved Jobs', icon: Bookmark, href: '/applicant/saved-jobs', match: ['applicant.saved-jobs'] },
    { label: 'My Applications', icon: BriefcaseBusiness, href: '/applicant/applications', match: ['applicant.applications.index', 'applicant.applications.show'] },
    { label: 'My Profile', icon: UserCircle2, href: '/applicant/profile', match: ['applicant.profile'] },
    { label: 'Notifications', icon: Bell, href: '/applicant/notifications', match: ['applicant.notifications'] },
    { label: 'Settings', icon: Settings, href: '/applicant/settings', match: ['applicant.settings'] },
];

export default function ApplicantLayout({ current, title, subtitle, children }) {
    const { auth, recentNotifications = [] } = usePage().props;
    const completion = auth?.profile?.completion_percentage;
    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogout = () => {
        if (loggingOut) {
            return;
        }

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
            userName={auth?.user?.name || auth?.profile?.display_name || 'Applicant'}
            notifications={recentNotifications}
            badge={
                completion
                    ? <Badge tone="green">Profile {completion}% complete</Badge>
                    : <Badge tone="amber">Complete your profile</Badge>
            }
            sidebarFooter={
                <Button variant="ghost" className="w-full justify-start" onClick={handleLogout} loading={loggingOut} disabled={loggingOut}>
                    <LogOut className="h-4 w-4" />
                    Logout
                </Button>
            }
            showBottomNav
        >
            {children}
        </AppShell>
    );
}
