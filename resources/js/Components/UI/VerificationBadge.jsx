import Badge from './Badge';

export default function VerificationBadge({ status }) {
    const tone = status === 'Verified' ? 'green' : status === 'Pending' ? 'amber' : 'rose';

    return <Badge tone={tone}>{status} Verification</Badge>;
}
