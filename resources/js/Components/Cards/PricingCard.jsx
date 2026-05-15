import Badge from '../UI/Badge';
import Button from '../UI/Button';
import Card from '../UI/Card';

export default function PricingCard({
    plan,
    yearly = false,
    current = false,
    actionLabel = null,
    onAction = null,
    loading = false,
    disabled = false,
    footerNote = null,
}) {
    const price = yearly ? plan.priceYearly : plan.priceMonthly;

    return (
        <Card className={`flex h-full flex-col gap-5 p-6 ${plan.featured ? 'border-primary-300 ring-2 ring-primary-200' : ''}`} hover>
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h3 className="text-xl font-semibold text-slate-900">{plan.name}</h3>
                    <p className="mt-2 text-sm text-slate-500">{plan.description}</p>
                </div>
                {plan.featured && <Badge tone="blue">Popular</Badge>}
            </div>
            <div>
                <p className="text-3xl font-semibold text-slate-900">{price}</p>
                <p className="text-sm text-slate-500">{yearly ? 'Billed yearly' : 'Billed monthly'}</p>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
                {plan.features.map((feature) => (
                    <li key={feature}>* {feature}</li>
                ))}
            </ul>
            <div className="mt-auto">
                <Button
                    variant={current ? 'secondary' : 'primary'}
                    className="w-full"
                    onClick={onAction}
                    loading={loading}
                    disabled={disabled}
                >
                    {actionLabel || (current ? 'Current Plan' : 'Upgrade')}
                </Button>
                {footerNote && <p className="mt-3 text-xs text-slate-500">{footerNote}</p>}
            </div>
        </Card>
    );
}
