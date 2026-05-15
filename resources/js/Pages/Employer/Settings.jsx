import { useForm } from '@inertiajs/react';
import EmployerLayout from '../../Components/Layouts/EmployerLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Card from '../../Components/UI/Card';
import FieldGroup from '../../Components/Forms/FieldGroup';
import Input from '../../Components/UI/Input';
import Textarea from '../../Components/UI/Textarea';
import Button from '../../Components/UI/Button';
import FilePreviewCard from '../../Components/UI/FilePreviewCard';

export default function EmployerSettings({ user, profile = null, companyFiles = {} }) {
    const companyForm = useForm({
        _method: 'put',
        company_name: profile?.company_name || '',
        business_type: profile?.business_type || '',
        company_description: profile?.company_description || '',
        company_address: profile?.company_address || '',
        barangay: profile?.barangay || '',
        municipality: profile?.municipality || '',
        province: profile?.province || 'Southern Leyte',
        contact_person: profile?.contact_person || '',
        contact_number: profile?.contact_number || '',
        company_email: profile?.company_email || '',
        company_logo: null,
        business_permit_file: null,
    });

    const accountForm = useForm({
        _method: 'put',
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        address: user?.address || '',
    });

    const passwordForm = useForm({
        _method: 'put',
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submitCompany = (event) => {
        event.preventDefault();
        companyForm.post('/employer/settings/company', {
            forceFormData: true,
        });
    };

    const submitAccount = (event) => {
        event.preventDefault();
        accountForm.post('/employer/settings/account');
    };

    const submitPassword = (event) => {
        event.preventDefault();
        passwordForm.post('/employer/settings/password', {
            onSuccess: () => passwordForm.reset('current_password', 'password', 'password_confirmation'),
        });
    };

    return (
        <EmployerLayout current="Settings" title="Employer Settings" subtitle="Manage your company information and account preferences">
            <PageHeader
                title="Employer Settings"
                description="Update your WorkDitoPH employer profile, account contact details, and password from one place."
            />

            <form className="space-y-6" onSubmit={submitCompany}>
                <Card className="space-y-6 p-6">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">Company Settings</h3>
                        <p className="mt-1 text-sm text-slate-500">These details appear across your employer profile and job posts.</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        <FieldGroup label="Company name" hint={companyForm.errors.company_name}><Input value={companyForm.data.company_name} onChange={(event) => companyForm.setData('company_name', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Business type" hint={companyForm.errors.business_type}><Input value={companyForm.data.business_type} onChange={(event) => companyForm.setData('business_type', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Contact person" hint={companyForm.errors.contact_person}><Input value={companyForm.data.contact_person} onChange={(event) => companyForm.setData('contact_person', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Contact number" hint={companyForm.errors.contact_number}><Input value={companyForm.data.contact_number} onChange={(event) => companyForm.setData('contact_number', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Company email" hint={companyForm.errors.company_email}><Input type="email" value={companyForm.data.company_email} onChange={(event) => companyForm.setData('company_email', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Municipality" hint={companyForm.errors.municipality}><Input value={companyForm.data.municipality} onChange={(event) => companyForm.setData('municipality', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Barangay" hint={companyForm.errors.barangay}><Input value={companyForm.data.barangay} onChange={(event) => companyForm.setData('barangay', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Province" hint={companyForm.errors.province}><Input value={companyForm.data.province} onChange={(event) => companyForm.setData('province', event.target.value)} /></FieldGroup>
                        <div className="md:col-span-2">
                            <FieldGroup label="Company address" hint={companyForm.errors.company_address}><Input value={companyForm.data.company_address} onChange={(event) => companyForm.setData('company_address', event.target.value)} /></FieldGroup>
                        </div>
                        <div className="md:col-span-2">
                            <FieldGroup label="Company description" hint={companyForm.errors.company_description}><Textarea value={companyForm.data.company_description} onChange={(event) => companyForm.setData('company_description', event.target.value)} /></FieldGroup>
                        </div>
                        <div className="space-y-3">
                            <FieldGroup label="Company logo" hint={companyForm.errors.company_logo}><Input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={(event) => companyForm.setData('company_logo', event.target.files[0] || null)} /></FieldGroup>
                            <FilePreviewCard label="Company logo" existingFile={companyFiles.company_logo} selectedFile={companyForm.data.company_logo} />
                        </div>
                        <div className="space-y-3">
                            <FieldGroup label="Verification document" hint={companyForm.errors.business_permit_file}><Input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(event) => companyForm.setData('business_permit_file', event.target.files[0] || null)} /></FieldGroup>
                            <FilePreviewCard label="Verification document" existingFile={companyFiles.business_permit_file} selectedFile={companyForm.data.business_permit_file} />
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <Button type="submit" loading={companyForm.processing}>Save Company Settings</Button>
                    </div>
                </Card>
            </form>

            <form className="space-y-6" onSubmit={submitAccount}>
                <Card className="space-y-6 p-6">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">Account Settings</h3>
                        <p className="mt-1 text-sm text-slate-500">Manage your login identity and contact details.</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        <FieldGroup label="User name" hint={accountForm.errors.name}><Input value={accountForm.data.name} onChange={(event) => accountForm.setData('name', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Email" hint={accountForm.errors.email}><Input type="email" value={accountForm.data.email} onChange={(event) => accountForm.setData('email', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Phone" hint={accountForm.errors.phone}><Input value={accountForm.data.phone} onChange={(event) => accountForm.setData('phone', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Address" hint={accountForm.errors.address}><Input value={accountForm.data.address} onChange={(event) => accountForm.setData('address', event.target.value)} /></FieldGroup>
                    </div>
                    <div className="flex justify-end">
                        <Button type="submit" loading={accountForm.processing}>Save Account Settings</Button>
                    </div>
                </Card>
            </form>

            <form className="space-y-6" onSubmit={submitPassword}>
                <Card className="space-y-6 p-6">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">Password</h3>
                        <p className="mt-1 text-sm text-slate-500">Confirm your current password before saving a new one.</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        <FieldGroup label="Current password" hint={passwordForm.errors.current_password}><Input type="password" value={passwordForm.data.current_password} onChange={(event) => passwordForm.setData('current_password', event.target.value)} /></FieldGroup>
                        <div />
                        <FieldGroup label="New password" hint={passwordForm.errors.password}><Input type="password" value={passwordForm.data.password} onChange={(event) => passwordForm.setData('password', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Confirm new password" hint={passwordForm.errors.password_confirmation}><Input type="password" value={passwordForm.data.password_confirmation} onChange={(event) => passwordForm.setData('password_confirmation', event.target.value)} /></FieldGroup>
                    </div>
                    <div className="flex justify-end">
                        <Button type="submit" loading={passwordForm.processing}>Update Password</Button>
                    </div>
                </Card>
            </form>
        </EmployerLayout>
    );
}
