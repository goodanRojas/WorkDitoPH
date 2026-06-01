import { useForm } from '@inertiajs/react';
import EmployerLayout from '../../Components/Layouts/EmployerLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Card from '../../Components/UI/Card';
import FieldGroup from '../../Components/Forms/FieldGroup';
import Input from '../../Components/UI/Input';
import Textarea from '../../Components/UI/Textarea';
import Button from '../../Components/UI/Button';
import FilePreviewCard from '../../Components/UI/FilePreviewCard';
import CompanyRatingSummary from '../../Components/UI/CompanyRatingSummary';
import ReviewCard from '../../Components/UI/ReviewCard';
import Pagination from '../../Components/UI/Pagination';

export default function EmployerProfile({ profile = null, companyFiles = {}, reviewSummary = null, reviews = null }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        company_name: profile?.company_name || '',
        business_type: profile?.business_type || '',
        company_description: profile?.company_description || '',
        municipality: profile?.municipality || '',
        contact_person: profile?.contact_person || '',
        contact_number: profile?.contact_number || '',
        company_email: profile?.company_email || '',
        company_logo: null,
        business_permit_file: null,
    });

    const submit = (event) => {
        event.preventDefault();
        post('/employer/profile', { forceFormData: true });
    };

    return (
        <EmployerLayout current="Company Profile" title="Company Profile" subtitle="Complete your employer profile to unlock the rest of the dashboard">
            <PageHeader
                title="Employer Profile Setup"
                description="Add your company details, logo, and business permit so your account is ready for verification."
            />
            <Card className="space-y-5 p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                        <h3 className="text-xl font-semibold text-slate-900">Company reputation</h3>
                        <p className="mt-1 text-sm text-slate-500">Reviews are public and managed by platform moderation.</p>
                    </div>
                    {profile?.id && (
                        <Button as="a" href={`/companies/${profile.id}/reviews`} variant="secondary" size="sm">
                            Public Reviews
                        </Button>
                    )}
                </div>
                <CompanyRatingSummary summary={reviewSummary} />
                <div className="space-y-3">
                    {reviews?.data?.length > 0 ? reviews.data.map((review) => (
                        <ReviewCard key={review.id} review={review} />
                    )) : (
                        <p className="surface-muted p-4 text-sm text-slate-500">No company reviews yet.</p>
                    )}
                </div>
                <Pagination paginator={reviews} />
            </Card>
            <form className="space-y-6" onSubmit={submit}>
                <Card className="grid gap-4 p-6 md:grid-cols-2">
                    <FieldGroup label="Company name" hint={errors.company_name}><Input value={data.company_name} onChange={(event) => setData('company_name', event.target.value)} /></FieldGroup>
                    <FieldGroup label="Business type" hint={errors.business_type}><Input value={data.business_type} onChange={(event) => setData('business_type', event.target.value)} /></FieldGroup>
                    <FieldGroup label="Municipality" hint={errors.municipality}><Input value={data.municipality} onChange={(event) => setData('municipality', event.target.value)} /></FieldGroup>
                    <FieldGroup label="Contact person" hint={errors.contact_person}><Input value={data.contact_person} onChange={(event) => setData('contact_person', event.target.value)} /></FieldGroup>
                    <FieldGroup label="Contact number" hint={errors.contact_number}><Input value={data.contact_number} onChange={(event) => setData('contact_number', event.target.value)} /></FieldGroup>
                    <FieldGroup label="Company email" hint={errors.company_email}><Input type="email" value={data.company_email} onChange={(event) => setData('company_email', event.target.value)} /></FieldGroup>
                    <div className="md:col-span-2">
                        <FieldGroup label="Company description" hint={errors.company_description}><Textarea value={data.company_description} onChange={(event) => setData('company_description', event.target.value)} /></FieldGroup>
                    </div>
                    <div className="space-y-3">
                        <FieldGroup label="Company logo" hint={errors.company_logo}><Input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={(event) => setData('company_logo', event.target.files[0] || null)} /></FieldGroup>
                        <FilePreviewCard label="Company logo" existingFile={companyFiles.company_logo} selectedFile={data.company_logo} />
                    </div>
                    <div className="space-y-3">
                        <FieldGroup label="Business permit" hint={errors.business_permit_file}><Input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(event) => setData('business_permit_file', event.target.files[0] || null)} /></FieldGroup>
                        <FilePreviewCard label="Business permit" existingFile={companyFiles.business_permit_file} selectedFile={data.business_permit_file} />
                    </div>
                </Card>
                <div className="flex justify-end">
                    <Button type="submit" loading={processing}>Save company profile</Button>
                </div>
            </form>
        </EmployerLayout>
    );
}
