import { router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { CheckCircle2, CreditCard, Sparkles } from 'lucide-react';
import EmployerLayout from '../../Components/Layouts/EmployerLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Card from '../../Components/UI/Card';
import Tabs from '../../Components/UI/Tabs';
import PricingCard from '../../Components/Cards/PricingCard';
import SubscriptionConfirmModal from '../../Components/Modals/SubscriptionConfirmModal';
import Badge from '../../Components/UI/Badge';
import Button from '../../Components/UI/Button';

export default function EmployerSubscription({
    plans = [],
    billingHistory = [],
    currentSubscription = null,
    usage = {},
    pendingPayment = null,
    canSimulatePayments = false,
    paymongoConfigured = false,
}) {
    const [yearly, setYearly] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [processingPlanId, setProcessingPlanId] = useState(null);
    const [processingAction, setProcessingAction] = useState(null);

    const billingCycle = yearly ? 'yearly' : 'monthly';
    const selectedPriceValue = yearly ? selectedPlan?.priceYearlyValue : selectedPlan?.priceMonthlyValue;
    const jobPostLimitLabel = usage.job_post_limit ?? 'Unlimited';
    const featuredLimitLabel = usage.featured_job_limit ?? 'Unlimited';

    const hasPendingPayment = Boolean(pendingPayment?.id);

    const handleChoosePlan = (plan) => {
        setSelectedPlan(plan);
        setConfirmOpen(true);
    };

    const submitPlan = () => {
        if (!selectedPlan) {
            return;
        }

        setProcessingPlanId(selectedPlan.id);

        const isFree = ((billingCycle === 'yearly' ? selectedPlan.priceYearlyValue : selectedPlan.priceMonthlyValue) || 0) <= 0;
        const url = isFree
            ? `/employer/subscription/plans/${selectedPlan.id}/activate-free`
            : `/employer/subscription/plans/${selectedPlan.id}/checkout`;

        router.post(url, { billing_cycle: billingCycle }, {
            preserveScroll: true,
            onFinish: () => {
                setProcessingPlanId(null);
                setConfirmOpen(false);
            },
        });
    };

    const cancelSubscription = () => {
        setProcessingAction('cancel');
        router.post('/employer/subscription/cancel', {}, {
            preserveScroll: true,
            onFinish: () => setProcessingAction(null),
        });
    };

    const simulatePayment = () => {
        if (!pendingPayment?.id) {
            return;
        }

        setProcessingAction('simulate');
        router.post(`/employer/subscription/payments/${pendingPayment.id}/simulate-success`, {}, {
            preserveScroll: true,
            onFinish: () => setProcessingAction(null),
        });
    };

    const usageCards = useMemo(() => [
        {
            label: 'Active job posts used',
            value: `${usage.job_posts_used ?? 0} / ${jobPostLimitLabel}`,
        },
        {
            label: 'Featured jobs used',
            value: `${usage.featured_jobs_used ?? 0} / ${featuredLimitLabel}`,
        },
        {
            label: 'Applicant views',
            value: usage.applicant_view_limit ? `${usage.applicant_views_used ?? 0} / ${usage.applicant_view_limit}` : 'Not limited',
        },
    ], [featuredLimitLabel, jobPostLimitLabel, usage]);

    return (
        <EmployerLayout current="Subscription" title="Subscription" subtitle="Manage your plan, billing, and employer feature access">
            <PageHeader
                title="Subscription Plans"
                description="Choose the visibility and hiring tools that fit your team."
                action={currentSubscription?.statusRaw === 'active' ? (
                    <Button variant="secondary" onClick={cancelSubscription} loading={processingAction === 'cancel'}>
                        Cancel Current Subscription
                    </Button>
                ) : null}
            />

            <Card className="space-y-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <p className="text-sm text-slate-500">Current plan</p>
                        <div className="mt-1 flex flex-wrap items-center gap-3">
                            <h2 className="text-2xl font-semibold text-slate-900">{currentSubscription?.name || 'No active plan'}</h2>
                            {currentSubscription && <Badge tone={currentSubscription.statusRaw === 'active' ? 'green' : currentSubscription.statusRaw === 'pending' ? 'amber' : 'slate'}>{currentSubscription.status}</Badge>}
                        </div>
                        <p className="mt-2 text-sm text-slate-600">
                            Billing cycle: {currentSubscription?.billingCycle || 'Monthly'}
                            {currentSubscription?.endsAt ? ` • Renews/ends ${currentSubscription.endsAt}` : ''}
                        </p>
                    </div>
                    <div className="rounded-3xl border border-primary-100 bg-primary-50 px-4 py-3 text-sm text-primary-700">
                        Sandbox mode: No real payment will be charged.
                    </div>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                    {usageCards.map((item) => (
                        <div key={item.label} className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                            <p className="text-sm text-slate-500">{item.label}</p>
                            <p className="mt-2 text-lg font-semibold text-slate-900">{item.value}</p>
                        </div>
                    ))}
                </div>
            </Card>

            {pendingPayment && (
                <Card className="space-y-4 border border-amber-200 bg-amber-50 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-amber-800">
                                <CreditCard className="h-4 w-4" />
                                <p className="font-semibold">Pending sandbox payment</p>
                            </div>
                            <p className="mt-2 text-sm text-amber-700">
                                {pendingPayment.planName} • {pendingPayment.amount} • {pendingPayment.billingCycle}
                            </p>
                            <p className="mt-1 text-xs text-amber-700/80">Created {pendingPayment.createdAt}</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {pendingPayment.checkoutUrl && (
                                <Button as="a" href={pendingPayment.checkoutUrl} target="_blank" rel="noreferrer">
                                    Open Checkout
                                </Button>
                            )}
                            {canSimulatePayments && (
                                <Button variant="secondary" onClick={simulatePayment} loading={processingAction === 'simulate'}>
                                    Simulate Success
                                </Button>
                            )}
                        </div>
                    </div>
                    {!paymongoConfigured && (
                        <p className="text-sm text-amber-800">
                            PayMongo sandbox keys are not configured yet. You can still simulate a successful payment locally for development.
                        </p>
                    )}
                </Card>
            )}

            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={() => setYearly(false)}
                    className={`rounded-2xl px-4 py-2 text-sm font-medium ${!yearly ? 'bg-primary-600 text-white' : 'bg-white text-slate-600'}`}
                >
                    Monthly
                </button>
                <button
                    type="button"
                    onClick={() => setYearly(true)}
                    className={`rounded-2xl px-4 py-2 text-sm font-medium ${yearly ? 'bg-primary-600 text-white' : 'bg-white text-slate-600'}`}
                >
                    Yearly
                </button>
            </div>

            <div className="grid gap-6 xl:grid-cols-4">
                {plans.map((plan) => (
                    <PricingCard
                        key={plan.id}
                        plan={plan}
                        yearly={yearly}
                        current={plan.current}
                        onAction={() => handleChoosePlan(plan)}
                        loading={processingPlanId === plan.id}
                        disabled={plan.current || hasPendingPayment}
                        actionLabel={plan.current ? 'Current Plan' : (((billingCycle === 'yearly' ? plan.priceYearlyValue : plan.priceMonthlyValue) || 0) <= 0 ? 'Activate Free Plan' : 'Choose Plan')}
                        footerNote={plan.canViewApplicantContacts ? 'Includes applicant contact access.' : 'Applicant contact details stay hidden on this plan.'}
                    />
                ))}
            </div>

            <Tabs
                tabs={[
                    {
                        label: 'Billing history',
                        content: (
                            <Card className="space-y-4 p-6">
                                {billingHistory.length > 0 ? billingHistory.map((bill) => (
                                    <div key={bill.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 px-4 py-3">
                                        <div>
                                            <p className="font-semibold text-slate-900">{bill.invoice}</p>
                                            <p className="text-sm text-slate-500">{bill.planName} • {bill.date}</p>
                                            {bill.providerCheckoutId && <p className="text-xs text-slate-400">Checkout ID: {bill.providerCheckoutId}</p>}
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-slate-900">{bill.amount}</p>
                                            <p className="text-sm text-success-600">{bill.status}</p>
                                        </div>
                                    </div>
                                )) : (
                                    <p className="text-sm text-slate-500">No subscription payments yet.</p>
                                )}
                            </Card>
                        ),
                    },
                    {
                        label: 'Plan features',
                        content: (
                            <Card className="space-y-4 p-6">
                                {plans.map((plan) => (
                                    <div key={`${plan.id}-features`} className="rounded-2xl border border-slate-100 p-4">
                                        <div className="flex items-center justify-between gap-3">
                                            <h3 className="font-semibold text-slate-900">{plan.name}</h3>
                                            {plan.current && <Badge tone="green">Current</Badge>}
                                        </div>
                                        <div className="mt-4 grid gap-2 text-sm text-slate-600">
                                            {plan.features.map((feature) => (
                                                <div key={feature} className="flex items-center gap-2">
                                                    <CheckCircle2 className="h-4 w-4 text-success-600" />
                                                    <span>{feature}</span>
                                                </div>
                                            ))}
                                            <div className="mt-2 flex items-center gap-2">
                                                <Sparkles className="h-4 w-4 text-primary-600" />
                                                <span>Job post limit: {plan.jobPostLimit ?? 'Unlimited'} • Featured jobs: {plan.featuredJobLimit ?? 'Unlimited'}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </Card>
                        ),
                    },
                ]}
            />

            <SubscriptionConfirmModal
                open={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                plan={selectedPlan}
                billingCycle={billingCycle}
                onConfirm={submitPlan}
                loading={processingPlanId === selectedPlan?.id}
            />
        </EmployerLayout>
    );
}
