import Badge from './Badge';

export default function RoleBadge({ role }) {
    const label = role?.replace('_', ' ');
    const tone = role === 'admin' || role === 'Admin' ? 'purple' : role === 'employer' || role === 'Employer' ? 'blue' : role === 'training_provider' || role === 'Training Provider' ? 'amber' : 'green';

    return <Badge tone={tone}>{label}</Badge>;
}
