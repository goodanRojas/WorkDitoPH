import ConfirmModal from './ConfirmModal';

export default function SubscriptionConfirmModal({
    open,
    onClose,
    plan = null,
    billingCycle = 'monthly',
    onConfirm,
    loading = false,
}) {
    return (
        <ConfirmModal
            open={open}
            onClose={onClose}
            title={plan ? `Choose ${plan.name}` : 'Choose a subscription'}
            description={plan ? `You are about to continue with the ${billingCycle} ${plan.name}.` : 'Confirm the selected subscription plan.'}
            confirmLabel={plan?.priceMonthlyValue === 0 && plan?.priceYearlyValue === 0 ? 'Activate Plan' : 'Continue to Checkout'}
            confirmVariant="primary"
            onConfirm={onConfirm}
            confirmLoading={loading}
        />
    );
}
