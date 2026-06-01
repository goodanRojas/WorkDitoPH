import { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import BaseModal from './BaseModal';
import Button from '../UI/Button';
import Textarea from '../UI/Textarea';
import StarRating from '../UI/StarRating';

export default function ReviewModal({ open, onClose, application = null }) {
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        rating: 0,
        comment: '',
    });

    useEffect(() => {
        if (open) {
            reset();
            clearErrors();
        }
    }, [open]);

    const submit = (event) => {
        event.preventDefault();

        if (!application?.reviewStoreUrl || processing) {
            return;
        }

        post(application.reviewStoreUrl, {
            preserveScroll: true,
            onSuccess: onClose,
        });
    };

    return (
        <BaseModal
            open={open}
            onClose={processing ? () => {} : onClose}
            title={`Review ${application?.companyName || 'company'}`}
            footer={(
                <div className="flex justify-end gap-3">
                    <Button type="button" variant="ghost" onClick={onClose} disabled={processing}>Cancel</Button>
                    <Button type="submit" form="company-review-form" loading={processing} disabled={processing || !data.rating}>
                        Submit Review
                    </Button>
                </div>
            )}
        >
            <form id="company-review-form" className="space-y-5" onSubmit={submit}>
                <div>
                    <p className="text-sm font-semibold text-slate-900">{application?.jobTitle}</p>
                    <p className="mt-1 text-sm text-slate-500">Share a short, honest review based on your hired experience.</p>
                </div>
                <div>
                    <label className="text-sm font-medium text-slate-700">Rating</label>
                    <div className="mt-2">
                        <StarRating rating={data.rating} editable size="lg" onChange={(rating) => setData('rating', rating)} />
                    </div>
                    {errors.rating && <p className="mt-2 text-sm text-rose-600">{errors.rating}</p>}
                </div>
                <div>
                    <label className="text-sm font-medium text-slate-700">Comment</label>
                    <Textarea
                        className="mt-2"
                        value={data.comment}
                        maxLength={1000}
                        placeholder="Describe communication, onboarding, workplace experience, or hiring process..."
                        onChange={(event) => setData('comment', event.target.value)}
                    />
                    <div className="mt-2 flex justify-between gap-3 text-xs text-slate-400">
                        <span>{errors.comment || 'Optional, up to 1000 characters.'}</span>
                        <span>{data.comment.length}/1000</span>
                    </div>
                </div>
            </form>
        </BaseModal>
    );
}
