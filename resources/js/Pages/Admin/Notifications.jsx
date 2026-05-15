import AdminLayout from '../../Components/Layouts/AdminLayout';
import NotificationsPage from '../Shared/NotificationsPage';

export default function AdminNotifications({ notifications }) {
    return (
        <AdminLayout current="Announcements" title="Notifications" subtitle="Watch platform updates and moderation activity">
            <NotificationsPage notifications={notifications} />
        </AdminLayout>
    );
}
