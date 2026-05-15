import { Menu, Search } from 'lucide-react';
import Avatar from '../UI/Avatar';
import Input from '../UI/Input';
import NotificationBell from '../Notifications/NotificationBell';

export default function AppTopbar({
    onMenuClick,
    title,
    subtitle,
    userName,
    notifications = [],
    unreadNotificationsCount = 0,
    badge,
}) {
    return (
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-slate-50/90 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3">
                    <button type="button" onClick={onMenuClick} className="rounded-2xl border border-slate-200 bg-white p-3 xl:hidden">
                        <Menu className="h-5 w-5 text-slate-600" />
                    </button>
                    <div>
                        <p className="text-sm font-semibold text-slate-900">{title}</p>
                        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
                    </div>
                </div>
                <div className="hidden max-w-md flex-1 lg:block">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <Input placeholder="Search jobs, applicants, reports..." className="pl-10" />
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    {badge}
                    <NotificationBell notifications={notifications} unreadCount={unreadNotificationsCount} />
                    <div className="hidden sm:flex sm:items-center sm:gap-3">
                        <Avatar name={userName} />
                        <div className="text-right">
                            <p className="text-sm font-semibold text-slate-900">{userName}</p>
                            <p className="text-xs text-slate-400">Online</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
