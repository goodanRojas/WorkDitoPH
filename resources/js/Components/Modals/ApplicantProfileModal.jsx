import BaseModal from './BaseModal';
import Badge from '../UI/Badge';
import ApplicationTimeline from '../UI/ApplicationTimeline';

export default function ApplicantProfileModal({ open, onClose, applicant, canViewApplicantContacts = false }) {
    if (!applicant) {
        return null;
    }

    return (
        <BaseModal open={open} onClose={onClose} title={applicant.name}>
            <div className="space-y-6">
                <div>
                    <p className="text-sm text-slate-500">{applicant.location}</p>
                    <p className="mt-2 text-sm font-medium text-slate-700">{applicant.appliedJob}</p>
                    {applicant.summary && <p className="mt-3 text-sm text-slate-600">{applicant.summary}</p>}
                </div>
                <div className="flex flex-wrap gap-2">
                    {applicant.skills.map((skill) => (
                        <Badge key={skill}>{skill}</Badge>
                    ))}
                </div>
                {canViewApplicantContacts ? (
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                        <p>Email: {applicant.email || 'Not provided'}</p>
                        <p className="mt-1">Phone: {applicant.phone || 'Not provided'}</p>
                    </div>
                ) : (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                        Upgrade your subscription to view applicant contact details.
                    </div>
                )}
                <ApplicationTimeline completed={applicant.timeline} />
            </div>
        </BaseModal>
    );
}
