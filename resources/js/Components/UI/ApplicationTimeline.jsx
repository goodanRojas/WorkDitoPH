import { CheckCircle2, Circle } from 'lucide-react';

const steps = ['Submitted', 'Under Review', 'Shortlisted', 'Interview', 'Hired'];

export default function ApplicationTimeline({ completed = [] }) {
    const finalStep = completed.find((step) => step === 'Rejected' || step === 'Withdrawn');
    const visibleSteps = finalStep ? [...steps, finalStep] : steps;

    return (
        <div className="space-y-3">
            {visibleSteps.map((step) => {
                const isDone = completed.includes(step);

                return (
                    <div key={step} className="flex items-center gap-3 text-sm">
                        {isDone ? (
                            <CheckCircle2 className="h-4 w-4 text-success-600" />
                        ) : (
                            <Circle className="h-4 w-4 text-slate-300" />
                        )}
                        <span className={isDone ? 'font-medium text-slate-900' : 'text-slate-500'}>
                            {step}
                        </span>
                    </div>
                );
            })}
        </div>
    );
}
