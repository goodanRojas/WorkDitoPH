import { usePage } from '@inertiajs/react';
import ApplicantDashboard from './Applicant/Dashboard';
import EmployerDashboard from './Employer/Dashboard';
import AdminDashboard from './Admin/Dashboard';
import TrainingProviderDashboard from './TrainingProvider/Dashboard';

export default function Dashboard(props) {
    const authRole = usePage().props.auth?.user?.role;
    const role = props.role || authRole || 'applicant';

    if (role === 'employer') {
        return <EmployerDashboard />;
    }

    if (role === 'admin') {
        return <AdminDashboard />;
    }

    if (role === 'training_provider') {
        return <TrainingProviderDashboard />;
    }

    return <ApplicantDashboard />;
}
