import Card from '../UI/Card';
import Avatar from '../UI/Avatar';
import StatusBadge from '../UI/StatusBadge';
import Button from '../UI/Button';
import Badge from '../UI/Badge';

export default function ApplicantCard({ applicant, onView, onShortlist, onReject, processingAction = null }) {
    return (
        <Card className="space-y-4 p-5" hover>
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Avatar name={applicant.name} />
                    <div>
                        <h3 className="font-semibold text-slate-900">{applicant.name}</h3>
                        <p className="text-sm text-slate-500">{applicant.appliedJob}</p>
                    </div>
                </div>
                <StatusBadge status={applicant.status} />
            </div>
            <div className="flex flex-wrap gap-2">
                {applicant.skills.map((skill) => (
                    <Badge key={skill}>{skill}</Badge>
                ))}
            </div>
            <div className="flex items-center justify-between gap-3 text-sm text-slate-500">
                <span>{applicant.location}</span>
                <span>{applicant.certifications[0]}</span>
            </div>
            <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={() => onView?.(applicant)}>
                    View Profile
                </Button>
                <Button size="sm" onClick={() => onShortlist?.(applicant)} loading={processingAction === 'shortlisted'}>
                    Shortlist
                </Button>
                <Button variant="danger" size="sm" onClick={() => onReject?.(applicant)} loading={processingAction === 'rejected'}>
                    Reject
                </Button>
            </div>
        </Card>
    );
}
