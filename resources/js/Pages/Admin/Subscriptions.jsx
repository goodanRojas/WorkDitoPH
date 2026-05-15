import { router } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../Components/Layouts/AdminLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Card from '../../Components/UI/Card';
import Input from '../../Components/UI/Input';
import Select from '../../Components/UI/Select';
import Button from '../../Components/UI/Button';
import Pagination from '../../Components/UI/Pagination';
import Tabs from '../../Components/UI/Tabs';
import Badge from '../../Components/UI/Badge';

export default function AdminSubscriptions({ subscriptions, payments, filters = {} }) {
    const [search, setSearch] = useState(filters.search || '');
    const [processingAction, setProcessingAction] = useState(null);

    const runFilter = (next = {}) => {
        router.get('/admin/subscriptions', {
            ...filters,
            ...next,
            page: 1,
            payments_page: 1,
        }, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const cancelSubscription = (subscriptionId) => {
        setProcessingAction(`cancel:${subscriptionId}`);
        router.patch(`/admin/subscriptions/${subscriptionId}/cancel`, {}, {
            preserveScroll: true,
            onFinish: () => setProcessingAction(null),
        });
    };

    const markPaymentPaid = (paymentId) => {
        setProcessingAction(`paid:${paymentId}`);
        router.patch(`/admin/subscription-payments/${paymentId}/mark-paid`, {}, {
            preserveScroll: true,
            onFinish: () => setProcessingAction(null),
        });
    };

    return (
        <AdminLayout current="Subscriptions" title="Subscriptions" subtitle="Monitor employer plans and sandbox payments">
            <PageHeader
                title="Subscriptions"
                description="Review employer plan status, pending payments, and provider references."
            />

            <form
                className="grid gap-4 md:grid-cols-[1.2fr_0.8fr_0.8fr_auto]"
                onSubmit={(event) => {
                    event.preventDefault();
                    runFilter({ search });
                }}
            >
                <Input placeholder="Search company or plan..." value={search} onChange={(event) => setSearch(event.target.value)} />
                <Select value={filters.status || ''} onChange={(event) => runFilter({ status: event.target.value })}>
                    <option value="">All subscription statuses</option>
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="expired">Expired</option>
                    <option value="cancelled">Cancelled</option>
                </Select>
                <Select value={filters.payment_status || ''} onChange={(event) => runFilter({ payment_status: event.target.value })}>
                    <option value="">All payment statuses</option>
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="failed">Failed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="expired">Expired</option>
                </Select>
                <Button type="submit" variant="secondary">Search</Button>
            </form>

            <Tabs
                tabs={[
                    {
                        label: 'Subscriptions',
                        content: (
                            <div className="space-y-4">
                                <Card className="overflow-hidden p-0">
                                    <div className="grid grid-cols-[1.2fr_1fr_0.9fr_1fr] gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4 text-sm font-semibold text-slate-600">
                                        <span>Employer</span>
                                        <span>Plan</span>
                                        <span>Status</span>
                                        <span>Actions</span>
                                    </div>
                                    {subscriptions.data.map((subscription) => (
                                        <div key={subscription.id} className="grid grid-cols-1 gap-4 border-b border-slate-100 px-6 py-5 text-sm last:border-b-0 lg:grid-cols-[1.2fr_1fr_0.9fr_1fr]">
                                            <div>
                                                <p className="font-semibold text-slate-900">{subscription.companyName}</p>
                                                <p className="text-slate-500">{subscription.companyEmail}</p>
                                                {subscription.providerCheckoutId && <p className="text-xs text-slate-400">Checkout: {subscription.providerCheckoutId}</p>}
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900">{subscription.planName}</p>
                                                <p className="text-slate-500">{subscription.billingCycle}</p>
                                            </div>
                                            <div className="flex items-start">
                                                <Badge tone={subscription.statusRaw === 'active' ? 'green' : subscription.statusRaw === 'pending' ? 'amber' : 'slate'}>
                                                    {subscription.status}
                                                </Badge>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => cancelSubscription(subscription.id)}
                                                    loading={processingAction === `cancel:${subscription.id}`}
                                                    disabled={subscription.statusRaw === 'cancelled'}
                                                >
                                                    Cancel
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </Card>
                                <Pagination paginator={subscriptions} />
                            </div>
                        ),
                    },
                    {
                        label: 'Payments',
                        content: (
                            <div className="space-y-4">
                                <Card className="overflow-hidden p-0">
                                    <div className="grid grid-cols-[1.1fr_1fr_0.9fr_1.2fr] gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4 text-sm font-semibold text-slate-600">
                                        <span>Employer</span>
                                        <span>Amount</span>
                                        <span>Status</span>
                                        <span>Actions</span>
                                    </div>
                                    {payments.data.map((payment) => (
                                        <div key={payment.id} className="grid grid-cols-1 gap-4 border-b border-slate-100 px-6 py-5 text-sm last:border-b-0 lg:grid-cols-[1.1fr_1fr_0.9fr_1.2fr]">
                                            <div>
                                                <p className="font-semibold text-slate-900">{payment.companyName}</p>
                                                <p className="text-slate-500">{payment.planName}</p>
                                                {payment.providerCheckoutId && <p className="text-xs text-slate-400">Checkout: {payment.providerCheckoutId}</p>}
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900">{payment.amount}</p>
                                                <p className="text-slate-500">{payment.billingCycle}</p>
                                            </div>
                                            <div className="flex items-start">
                                                <Badge tone={payment.statusRaw === 'paid' ? 'green' : payment.statusRaw === 'pending' ? 'amber' : 'rose'}>
                                                    {payment.status}
                                                </Badge>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {payment.checkoutUrl && (
                                                    <Button as="a" href={payment.checkoutUrl} target="_blank" rel="noreferrer" variant="secondary" size="sm">
                                                        Open Checkout
                                                    </Button>
                                                )}
                                                <Button
                                                    size="sm"
                                                    onClick={() => markPaymentPaid(payment.id)}
                                                    loading={processingAction === `paid:${payment.id}`}
                                                    disabled={payment.statusRaw === 'paid'}
                                                >
                                                    Mark Paid
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </Card>
                                <Pagination paginator={payments} />
                            </div>
                        ),
                    },
                ]}
            />
        </AdminLayout>
    );
}
