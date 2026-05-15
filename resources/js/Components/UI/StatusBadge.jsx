import Badge from './Badge';

const toneMap = {
    Submitted: 'blue',
    'Under Review': 'amber',
    Shortlisted: 'purple',
    Interview: 'blue',
    Hired: 'green',
    Rejected: 'rose',
    Withdrawn: 'slate',
    Draft: 'slate',
    'Pending Approval': 'amber',
    Open: 'green',
    Closed: 'slate',
    Paused: 'purple',
    Archived: 'slate',
    Active: 'green',
    Pending: 'amber',
    Suspended: 'rose',
    Verified: 'green',
};

export default function StatusBadge({ status }) {
    return <Badge tone={toneMap[status] || 'slate'}>{status}</Badge>;
}
