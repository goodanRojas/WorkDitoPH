import {
    Bell,
    BriefcaseBusiness,
    CreditCard,
    FilePlus2,
    LayoutDashboard,
    LogOut,
    Settings,
    Users,
    Building2,
} from 'lucide-react';
import { router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppShell from './AppShell';
import Badge from '../UI/Badge';
import Button from '../UI/Button';

const items = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/employer/dashboard', match: ['employer.dashboard'] },
    { label: 'Company Profile', icon: Building2, href: '/employer/profile', match: ['employer.profile'] },
    {
        label: 'Job Posts',
        icon: BriefcaseBusiness,
        href: '/employer/job-posts',
        match: ['employer.job-posts.index', 'employer.job-posts.show', 'employer.job-posts.edit', 'employer.job-posts.applicants'],
    },
    { label: 'Create Job Post', icon: FilePlus2, href: '/employer/job-posts/create', match: ['employer.job-posts.create'] },
    { label: 'Applicants', icon: Users, href: '/employer/applicants', match: ['employer.applicants'] },
    { label: 'Subscription', icon: CreditCard, href: '/employer/subscription', match: ['employer.subscription'] },
    { label: 'Notifications', icon: Bell, href: '/employer/notifications', match: ['employer.notifications'] },
    { label: 'Settings', icon: Settings, href: '/employer/settings', match: ['employer.settings'] },
];

export default function EmployerLayout({ current, title, subtitle, children }) {
    const { auth, recentNotifications = [] } = usePage().props;
    const verification = auth?.profile?.verification_status;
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
            userName={auth?.profile?.display_name || auth?.user?.name || 'Employer'}
            notifications={recentNotifications}
            badge={
                verification
                    ? <Badge tone={verification === 'verified' ? 'green' : verification === 'rejected' ? 'rose' : 'amber'}>{verification}</Badge>
                    : <Badge tone="amber">Profile incomplete</Badge>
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
