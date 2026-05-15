import { useForm } from '@inertiajs/react';
import ApplicantLayout from '../../Components/Layouts/ApplicantLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Card from '../../Components/UI/Card';
import FieldGroup from '../../Components/Forms/FieldGroup';
import Input from '../../Components/UI/Input';
import Textarea from '../../Components/UI/Textarea';
import Button from '../../Components/UI/Button';
import SkillTagInput from '../../Components/UI/SkillTagInput';
import Select from '../../Components/UI/Select';

export default function Settings({ user, profile = null }) {
    const profileForm = useForm({
        _method: 'put',
        first_name: profile?.first_name || '',
        middle_name: profile?.middle_name || '',
        last_name: profile?.last_name || '',
        preferred_job_title: profile?.preferred_job_title || '',
        preferred_location: profile?.preferred_location || '',
        education_level: profile?.education_level || '',
        school_name: profile?.school_name || '',
        course_or_program: profile?.course_or_program || '',
        expected_salary: profile?.expected_salary || '',
        skills: (profile?.skills || []).join(', '),
        availability_status: profile?.availability_status || 'available',
        profile_summary: profile?.profile_summary || '',
        work_experience_summary: profile?.work_experience_summary || '',
        resume_file: null,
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
        profileForm.transform((data) => ({
            ...data,
            skills: data.skills.split(',').map((skill) => skill.trim()).filter(Boolean),
        })).post('/applicant/settings/profile', {
            forceFormData: true,
        });
    };

    const submitAccount = (event) => {
        event.preventDefault();
        accountForm.post('/applicant/settings/account');
    };

    const submitPassword = (event) => {
        event.preventDefault();
        passwordForm.post('/applicant/settings/password', {
            onSuccess: () => passwordForm.reset('current_password', 'password', 'password_confirmation'),
        });
    };

    const skillBadges = profileForm.data.skills.split(',').map((skill) => skill.trim()).filter(Boolean);

    return (
        <ApplicantLayout current="Settings" title="Settings" subtitle="Manage your applicant account and profile preferences">
            <PageHeader
                title="Applicant Settings"
                description="Update your WorkDitoPH applicant profile, account contact details, and password from one place."
            />

            <form className="space-y-6" onSubmit={submitProfile}>
                <Card className="space-y-6 p-6">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">Profile Settings</h3>
                        <p className="mt-1 text-sm text-slate-500">These details are used for job matching and employer visibility.</p>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        <FieldGroup label="First name" hint={profileForm.errors.first_name}><Input value={profileForm.data.first_name} onChange={(event) => profileForm.setData('first_name', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Middle name" hint={profileForm.errors.middle_name}><Input value={profileForm.data.middle_name} onChange={(event) => profileForm.setData('middle_name', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Last name" hint={profileForm.errors.last_name}><Input value={profileForm.data.last_name} onChange={(event) => profileForm.setData('last_name', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Preferred job title" hint={profileForm.errors.preferred_job_title}><Input value={profileForm.data.preferred_job_title} onChange={(event) => profileForm.setData('preferred_job_title', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Preferred location" hint={profileForm.errors.preferred_location}><Input value={profileForm.data.preferred_location} onChange={(event) => profileForm.setData('preferred_location', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Education level" hint={profileForm.errors.education_level}><Input value={profileForm.data.education_level} onChange={(event) => profileForm.setData('education_level', event.target.value)} /></FieldGroup>
                        <FieldGroup label="School name" hint={profileForm.errors.school_name}><Input value={profileForm.data.school_name} onChange={(event) => profileForm.setData('school_name', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Course or program" hint={profileForm.errors.course_or_program}><Input value={profileForm.data.course_or_program} onChange={(event) => profileForm.setData('course_or_program', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Expected salary" hint={profileForm.errors.expected_salary}><Input value={profileForm.data.expected_salary} onChange={(event) => profileForm.setData('expected_salary', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Availability status" hint={profileForm.errors.availability_status}>
                            <Select value={profileForm.data.availability_status} onChange={(event) => profileForm.setData('availability_status', event.target.value)}>
                                <option value="available">Available</option>
                                <option value="employed">Employed</option>
                                <option value="unavailable">Unavailable</option>
                            </Select>
                        </FieldGroup>
                    </div>
                    <FieldGroup label="Skills" hint={profileForm.errors.skills}>
                        <SkillTagInput skills={skillBadges} value={profileForm.data.skills} onChange={(event) => profileForm.setData('skills', event.target.value)} />
                    </FieldGroup>
                    <FieldGroup label="Profile summary" hint={profileForm.errors.profile_summary}>
                        <Textarea value={profileForm.data.profile_summary} onChange={(event) => profileForm.setData('profile_summary', event.target.value)} />
                    </FieldGroup>
                    <FieldGroup label="Work experience summary" hint={profileForm.errors.work_experience_summary}>
                        <Textarea value={profileForm.data.work_experience_summary} onChange={(event) => profileForm.setData('work_experience_summary', event.target.value)} />
                    </FieldGroup>
                    <FieldGroup label="Resume file" hint={profileForm.errors.resume_file}>
                        <Input type="file" onChange={(event) => profileForm.setData('resume_file', event.target.files[0])} />
                    </FieldGroup>
                    <div className="flex justify-end">
                        <Button type="submit" loading={profileForm.processing}>Save Profile Settings</Button>
                    </div>
                </Card>
            </form>

            <form className="space-y-6" onSubmit={submitAccount}>
                <Card className="space-y-6 p-6">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-900">Account Settings</h3>
                        <p className="mt-1 text-sm text-slate-500">Manage your login email and account contact information.</p>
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
                        <p className="mt-1 text-sm text-slate-500">Use your current password to securely update your login credentials.</p>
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
        </ApplicantLayout>
    );
}
