import ApplicantLayout from '../../Components/Layouts/ApplicantLayout';
import NotificationsPage from '../Shared/NotificationsPage';

export default function ApplicantNotifications({ notifications }) {
    return (
        <ApplicantLayout current="Notifications" title="Notifications" subtitle="Stay updated on applications and opportunities">
            <NotificationsPage notifications={notifications} />
        </ApplicantLayout>
    );
}
