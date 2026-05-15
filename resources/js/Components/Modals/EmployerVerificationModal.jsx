import BaseModal from './BaseModal';
import Button from '../UI/Button';

export default function EmployerVerificationModal({ open, onClose, employer, onApprove, onReject, processing = false }) {
    if (!employer) {
        return null;
    }

    return (
        <BaseModal
            open={open}
            onClose={onClose}
            title={`Verify ${employer.companyName}`}
            footer={
                <div className="flex justify-end gap-3">
                    <Button variant="secondary" onClick={onClose}>
                        Close
                    </Button>
                    <Button variant="danger" onClick={onReject} loading={processing}>
                        Reject
                    </Button>
                    <Button variant="success" onClick={onApprove} loading={processing}>
                        Approve
                    </Button>
                </div>
            }
        >
            <div className="space-y-3 text-sm text-slate-500">
                <p>
                    Contact person: <span className="font-medium text-slate-800">{employer.contactPerson}</span>
                </p>
                <p>
                    Business type: <span className="font-medium text-slate-800">{employer.businessType || 'Not provided'}</span>
                </p>
                <p>
                    Location: <span className="font-medium text-slate-800">{employer.municipality}, {employer.province}</span>
                </p>
                <p>
                    Company email: <span className="font-medium text-slate-800">{employer.companyEmail || 'Not provided'}</span>
                </p>
                <p>
                    Contact number: <span className="font-medium text-slate-800">{employer.contactNumber || 'Not provided'}</span>
                </p>
                <p>
                    Address: <span className="font-medium text-slate-800">{employer.companyAddress || 'Not provided'}</span>
                </p>
                {employer.companyDescription && (
                    <p>
                        Description: <span className="font-medium text-slate-800">{employer.companyDescription}</span>
                    </p>
                )}
                <p>
                    Business permit: {' '}
                    {employer.businessPermitFile ? (
                        <a
                            className="font-medium text-primary-700 underline underline-offset-2"
                            href={`/storage/${employer.businessPermitFile}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            View uploaded document
                        </a>
                    ) : (
                        <span className="font-medium text-slate-800">Not uploaded</span>
                    )}
                </p>
            </div>
        </BaseModal>
    );
}
