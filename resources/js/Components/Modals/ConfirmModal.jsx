import BaseModal from './BaseModal';
import Button from '../UI/Button';

export default function ConfirmModal({
    open,
    onClose,
    title,
    description,
    confirmLabel = 'Confirm',
    onConfirm,
    confirmVariant = 'danger',
    confirmLoading = false,
    children = null,
}) {
    return (
        <BaseModal
            open={open}
            onClose={onClose}
            title={title}
            footer={
                <div className="flex justify-end gap-3">
                    <Button variant="secondary" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button variant={confirmVariant} onClick={onConfirm} loading={confirmLoading}>
                        {confirmLabel}
                    </Button>
                </div>
            }
        >
            <p className="text-sm text-slate-500">{description}</p>
            {children}
        </BaseModal>
    );
}
