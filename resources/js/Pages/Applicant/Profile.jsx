import { useForm } from '@inertiajs/react';
import ApplicantLayout from '../../Components/Layouts/ApplicantLayout';
import PageHeader from '../../Components/UI/PageHeader';
import FormSection from '../../Components/Forms/FormSection';
import FieldGroup from '../../Components/Forms/FieldGroup';
import Input from '../../Components/UI/Input';
import Textarea from '../../Components/UI/Textarea';
import SkillTagInput from '../../Components/UI/SkillTagInput';
import Button from '../../Components/UI/Button';

export default function ApplicantProfile({ profile = null }) {
    const { data, setData, post, processing, errors, transform } = useForm({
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
        work_experience_summary: profile?.work_experience_summary || '',
        profile_summary: profile?.profile_summary || '',
        availability_status: profile?.availability_status || 'available',
        resume_file: null,
    });

    const submit = (event) => {
        event.preventDefault();
        transform((current) => ({
            ...current,
            skills: current.skills.split(',').map((skill) => skill.trim()).filter(Boolean),
        }));
        post('/applicant/profile', {
            forceFormData: true,
        });
    };

    const skillBadges = data.skills.split(',').map((skill) => skill.trim()).filter(Boolean);

    return (
        <ApplicantLayout current="My Profile" title="My Profile" subtitle="Keep your applicant profile complete and updated">
            <PageHeader title="Profile Setup" description="Update your applicant profile to improve matching and employer trust." />
            <form className="space-y-6" onSubmit={submit}>
                <FormSection title="Personal information">
                    <div className="grid gap-4 md:grid-cols-2">
                        <FieldGroup label="First name" hint={errors.first_name}><Input value={data.first_name} onChange={(event) => setData('first_name', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Last name" hint={errors.last_name}><Input value={data.last_name} onChange={(event) => setData('last_name', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Preferred job title" hint={errors.preferred_job_title}><Input value={data.preferred_job_title} onChange={(event) => setData('preferred_job_title', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Preferred location" hint={errors.preferred_location}><Input value={data.preferred_location} onChange={(event) => setData('preferred_location', event.target.value)} /></FieldGroup>
                    </div>
                </FormSection>
                <FormSection title="Education">
                    <div className="grid gap-4 md:grid-cols-2">
                        <FieldGroup label="Education level" hint={errors.education_level}><Input value={data.education_level} onChange={(event) => setData('education_level', event.target.value)} /></FieldGroup>
                        <FieldGroup label="School name" hint={errors.school_name}><Input value={data.school_name} onChange={(event) => setData('school_name', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Course or program" hint={errors.course_or_program}><Input value={data.course_or_program} onChange={(event) => setData('course_or_program', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Expected salary" hint={errors.expected_salary}><Input value={data.expected_salary} onChange={(event) => setData('expected_salary', event.target.value)} /></FieldGroup>
                    </div>
                </FormSection>
                <FormSection title="Skills">
                    <SkillTagInput skills={skillBadges} value={data.skills} onChange={(event) => setData('skills', event.target.value)} />
                </FormSection>
                <FormSection title="Work experience summary">
                    <Textarea value={data.work_experience_summary} onChange={(event) => setData('work_experience_summary', event.target.value)} />
                </FormSection>
                <FormSection title="Resume upload">
                    <Input type="file" onChange={(event) => setData('resume_file', event.target.files[0])} />
                    {errors.resume_file && <p className="text-xs text-rose-500">{errors.resume_file}</p>}
                </FormSection>
                <div className="flex justify-end">
                    <Button type="submit" loading={processing}>Save changes</Button>
                </div>
            </form>
        </ApplicantLayout>
    );
}
