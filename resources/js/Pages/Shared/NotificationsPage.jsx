import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import PageHeader from '../../Components/UI/PageHeader';
import Card from '../../Components/UI/Card';
import Button from '../../Components/UI/Button';
import EmptyState from '../../Components/UI/EmptyState';
import NotificationItem from '../../Components/Notifications/NotificationItem';
import Pagination from '../../Components/UI/Pagination';
import { useNotificationCenter } from '../../Components/Notifications/NotificationCenterProvider';

export default function NotificationsPage({ notifications = [] }) {
    const initialItems = notifications?.data || notifications || [];
    const [items, setItems] = useState(initialItems);
    const { markAsRead, markAllAsRead } = useNotificationCenter();

    useEffect(() => {
        setItems(initialItems);
    }, [notifications]);

    return (
        <div className="space-y-6">
            <PageHeader
                title="Notifications"
                description="Stay updated with job activity, approvals, reminders, and system announcements."
                action={(
                    <div className="flex gap-2">
                        <Button variant="ghost" onClick={async () => {
                            setItems((current) => current.map((item) => ({ ...item, read: true })));
                            await markAllAsRead();
                        }}>
                            Mark all read
                        </Button>
                        <Button variant="secondary" onClick={() => router.reload()}>Refresh</Button>
                    </div>
                )}
            />
            <Card className="space-y-3 p-5">
                {items.length > 0 ? (
                    items.map((notification) => (
                        <NotificationItem
                            key={notification.id}
                            notification={notification}
                            onClick={notification.url ? async () => {
                                setItems((current) => current.map((item) => item.id === notification.id ? { ...item, read: true } : item));
                                await markAsRead(notification.id);
                                router.visit(notification.url);
                            } : null}
                            action={!notification.read ? (
                                <button
                                    type="button"
                                    className="mt-2 text-xs font-semibold text-primary-600"
                                    onClick={async (event) => {
                                        event.stopPropagation();
                                        setItems((current) => current.map((item) => item.id === notification.id ? { ...item, read: true } : item));
                                        await markAsRead(notification.id);
                                    }}
                                >
                                    Mark as read
                                </button>
                            ) : null}
                        />
                    ))
                ) : (
                    <EmptyState
                        title="No notifications yet."
                        description="When something important happens in your account, it will appear here."
                    />
                )}
            </Card>
            <Pagination paginator={notifications?.links ? notifications : null} />
        </div>
    );
}
