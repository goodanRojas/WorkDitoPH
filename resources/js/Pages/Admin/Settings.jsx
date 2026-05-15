import { useForm } from '@inertiajs/react';
import AdminLayout from '../../Components/Layouts/AdminLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Card from '../../Components/UI/Card';
import FieldGroup from '../../Components/Forms/FieldGroup';
import Input from '../../Components/UI/Input';
import Button from '../../Components/UI/Button';

export default function AdminSettings({ user, profile = null }) {
    const profileForm = useForm({
        _method: 'put',
        first_name: profile?.first_name || '',
        last_name: profile?.last_name || '',
        contact_number: profile?.contact_number || '',
        position: profile?.position || '',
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

    const submitProfile = (event) => {
        event.preventDefault();
        profileForm.post('/admin/settings/profile');
    };

    const submitAccount = (event) => {
        event.preventDefault();
        accountForm.post('/admin/settings/account');
    };

    const submitPassword = (event) => {
        event.preventDefault();
        passwordForm.post('/admin/settings/password', {
            onSuccess: () => passwordForm.reset('current_password', 'password', 'password_confirmation'),
        });
    };

    return (
        <AdminLayout current="Settings" title="Admin Settings" subtitle="Manage your administrator account and platform identity">
            <PageHeader
                title="Admin Settings"
                description="Update your WorkDitoPH administrator profile, account details, and password from one place."
            />

            <form className="space-y-6" onSubmit={submitProfile}>
                <Card className="space-y-6 p-6">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">Administrator Profile</h3>
                        <p className="mt-1 text-sm text-slate-500">These details identify you across moderation and system actions.</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        <FieldGroup label="First name" hint={profileForm.errors.first_name}><Input value={profileForm.data.first_name} onChange={(event) => profileForm.setData('first_name', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Last name" hint={profileForm.errors.last_name}><Input value={profileForm.data.last_name} onChange={(event) => profileForm.setData('last_name', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Contact number" hint={profileForm.errors.contact_number}><Input value={profileForm.data.contact_number} onChange={(event) => profileForm.setData('contact_number', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Position" hint={profileForm.errors.position}><Input value={profileForm.data.position} onChange={(event) => profileForm.setData('position', event.target.value)} /></FieldGroup>
                    </div>
                    <div className="flex justify-end">
                        <Button type="submit" loading={profileForm.processing}>Save Profile Settings</Button>
                    </div>
                </Card>
            </form>

            <form className="space-y-6" onSubmit={submitAccount}>
                <Card className="space-y-6 p-6">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">Account Settings</h3>
                        <p className="mt-1 text-sm text-slate-500">Manage your login email and administrator contact details.</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        <FieldGroup label="Account name" hint={accountForm.errors.name}><Input value={accountForm.data.name} onChange={(event) => accountForm.setData('name', event.target.value)} /></FieldGroup>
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
                        <p className="mt-1 text-sm text-slate-500">Use your current password to securely update your administrator login.</p>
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
        </AdminLayout>
    );
}
