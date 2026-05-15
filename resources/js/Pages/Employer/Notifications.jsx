import EmployerLayout from '../../Components/Layouts/EmployerLayout';
import NotificationsPage from '../Shared/NotificationsPage';

export default function EmployerNotifications({ notifications }) {
    return (
        <EmployerLayout current="Notifications" title="Notifications" subtitle="Monitor approvals, applicants, and reminders">
            <NotificationsPage notifications={notifications} />
        </EmployerLayout>
    );
}
