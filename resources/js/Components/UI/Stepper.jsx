import { cn } from '../../utils/cn';

export default function Stepper({ steps = [], currentStep = 0 }) {
    return (
        <div className="grid gap-4 sm:grid-cols-3">
            {steps.map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                    <div
                        className={cn(
                            'flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold',
                            index <= currentStep
                                ? 'bg-primary-600 text-white'
                                : 'bg-slate-100 text-slate-500',
                        )}
                    >
                        {index + 1}
                    </div>
                    <span className={index === currentStep ? 'font-semibold text-slate-900' : 'text-sm text-slate-500'}>
                        {step}
                    </span>
                </div>
            ))}
        </div>
    );
}
