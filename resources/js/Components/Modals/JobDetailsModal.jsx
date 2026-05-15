import Badge from '../UI/Badge';
import BaseModal from './BaseModal';
import Button from '../UI/Button';
import SalaryRange from '../UI/SalaryRange';

export default function JobDetailsModal({ open, onClose, job, onToggleSave, onApply, saving = false, applying = false }) {
    if (!job) {
        return null;
    }

    return (
        <BaseModal
            open={open}
            onClose={onClose}
            title={job.title}
            footer={
                <div className="flex justify-end gap-3">
                    <Button variant="secondary" onClick={onToggleSave || onClose} loading={saving}>
                        {job.saved ? 'Remove Saved Job' : 'Save for later'}
                    </Button>
                    <Button onClick={onApply} loading={applying} disabled={job.applied || applying}>
                        {job.applied ? 'Applied' : 'Apply Now'}
                    </Button>
                </div>
            }
        >
            <div className="space-y-5">
                <div>
                    <p className="font-medium text-slate-700">{job.company}</p>
                    <p className="mt-1 text-sm text-slate-500">
                        {job.municipality}, {job.province}
                    </p>
                </div>
                <SalaryRange min={job.salaryMin} max={job.salaryMax} type={job.salaryType} />
                <div>
                    <h4 className="font-semibold text-slate-900">Description</h4>
                    <p className="mt-2 text-sm text-slate-500">{job.description}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-slate-900">Qualifications</h4>
                    <p className="mt-2 text-sm text-slate-500">{job.qualifications}</p>
                </div>
                {job.responsibilities && (
                    <div>
                        <h4 className="font-semibold text-slate-900">Responsibilities</h4>
                        <p className="mt-2 text-sm text-slate-500">{job.responsibilities}</p>
                    </div>
                )}
                <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                        <Badge key={skill}>{skill}</Badge>
                    ))}
                </div>
            </div>
        </BaseModal>
    );
}
