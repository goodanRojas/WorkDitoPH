import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { usePage } from '@inertiajs/react';
import { useToast } from './ToastProvider';

const NotificationCenterContext = createContext({
    notifications: [],
    unreadCount: 0,
    markAsRead: () => {},
    markAllAsRead: () => {},
    removeNotification: () => {},
});

function normalizeNotification(notification) {
    return {
        id: notification.id,
        title: notification.title || 'Notification',
        message: notification.message || '',
        type: notification.type || 'system',
        icon: notification.icon || 'bell',
        url: notification.url || null,
        read: Boolean(notification.read),
        timeAgo: notification.timeAgo || 'Just now',
        created_at: notification.created_at || new Date().toISOString(),
    };
}

export function NotificationCenterProvider({ children }) {
    const { auth, recentNotifications = [], unreadNotificationsCount = 0 } = usePage().props;
    const { addToast } = useToast();
    const [notifications, setNotifications] = useState(recentNotifications.map(normalizeNotification));
    const [unreadCount, setUnreadCount] = useState(unreadNotificationsCount);

    useEffect(() => {
        setNotifications(recentNotifications.map(normalizeNotification));
        setUnreadCount(unreadNotificationsCount);
    }, [recentNotifications, unreadNotificationsCount]);

    useEffect(() => {
        const userId = auth?.user?.id;

        if (!userId || !window.Echo) {
            return undefined;
        }

        const channelName = `App.Models.User.${userId}`;
        const channel = window.Echo.private(channelName);

        channel.notification((notification) => {
            const normalized = normalizeNotification(notification);

            setNotifications((current) => {
                if (current.some((item) => item.id === normalized.id)) {
                    return current;
                }

                return [normalized, ...current].slice(0, 5);
            });

            setUnreadCount((current) => current + 1);
            addToast({
                title: normalized.title,
                message: normalized.message,
                type: 'info',
            });
        });

        return () => {
            window.Echo.leave(channelName);
        };
    }, [auth?.user?.id, addToast]);

    const markAsRead = async (id) => {
        setNotifications((current) => {
            const wasUnread = current.some((item) => item.id === id && !item.read);

            if (wasUnread) {
                setUnreadCount((count) => Math.max(0, count - 1));
            }

            return current.map((item) => item.id === id ? { ...item, read: true } : item);
        });

        try {
            await window.axios.patch(`/notifications/${id}/read`);
        } catch (_error) {
            // Keep the UI responsive even if the request fails.
        }
    };

    const markAllAsRead = async () => {
        setNotifications((current) => current.map((item) => ({ ...item, read: true })));
        setUnreadCount(0);

        try {
            await window.axios.patch('/notifications/read-all');
        } catch (_error) {
            // Keep the UI responsive even if the request fails.
        }
    };

    const removeNotification = async (id) => {
        setNotifications((current) => current.filter((item) => item.id !== id));

        try {
            await window.axios.delete(`/notifications/${id}`);
        } catch (_error) {
            // Keep the UI responsive even if the request fails.
        }
    };

    const value = useMemo(() => ({
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        removeNotification,
    }), [notifications, unreadCount]);

    return (
        <NotificationCenterContext.Provider value={value}>
            {children}
        </NotificationCenterContext.Provider>
    );
}

export function useNotificationCenter() {
    return useContext(NotificationCenterContext);
}
