import Card from '../UI/Card';
import Button from '../UI/Button';
import NotificationItem from './NotificationItem';
import { useNotificationCenter } from './NotificationCenterProvider';
import { router } from '@inertiajs/react';

export default function NotificationDropdown({ notifications = [], onClose = null }) {
    const { markAllAsRead, markAsRead } = useNotificationCenter();

    return (
        <Card className="absolute right-0 top-14 z-30 w-[22rem] p-4 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h3 className="font-semibold text-slate-900">Notifications</h3>
                    <p className="text-xs text-slate-500">Latest updates from WorkDitoPH</p>
                </div>
                <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                    Mark all read
                </Button>
            </div>
            <div className="space-y-2">
                {notifications.slice(0, 4).map((notification) => (
                    <NotificationItem
                        key={notification.id}
                        notification={notification}
                        compact
                        onClick={async () => {
                            await markAsRead(notification.id);
                            if (notification.url) {
                                onClose?.();
                                router.visit(notification.url);
                            }
                        }}
                    />
                ))}
            </div>
        </Card>
    );
}
