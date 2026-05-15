import Card from '../UI/Card';
import VerificationBadge from '../UI/VerificationBadge';
import Button from '../UI/Button';

export default function EmployerCard({ employer, actionLabel = 'View details' }) {
    return (
        <Card className="space-y-4 p-5" hover>
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h3 className="font-semibold text-slate-900">{employer.companyName}</h3>
                    <p className="mt-1 text-sm text-slate-500">{employer.contactPerson}</p>
                </div>
                <VerificationBadge status={employer.verificationStatus} />
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                    <p className="text-slate-400">Location</p>
                    <p className="font-medium text-slate-700">{employer.municipality}</p>
                </div>
                <div>
                    <p className="text-slate-400">Plan</p>
                    <p className="font-medium text-slate-700">{employer.plan}</p>
                </div>
            </div>
            <Button variant="secondary" size="sm" className="w-full">
                {actionLabel}
            </Button>
        </Card>
    );
}
