import { useForm } from '@inertiajs/react';
import EmployerLayout from '../../Components/Layouts/EmployerLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Stepper from '../../Components/UI/Stepper';
import FormSection from '../../Components/Forms/FormSection';
import FieldGroup from '../../Components/Forms/FieldGroup';
import Input from '../../Components/UI/Input';
import Select from '../../Components/UI/Select';
import Textarea from '../../Components/UI/Textarea';
import SkillTagInput from '../../Components/UI/SkillTagInput';
import Button from '../../Components/UI/Button';

export default function EditJobPost({ jobPost, categories = [] }) {
    const { data, setData, put, processing, errors } = useForm({
        title: jobPost?.title || '',
        job_category_id: jobPost?.job_category_id || '',
        employment_type: jobPost?.employment_type || 'full_time',
        work_setup: jobPost?.work_setup || 'hybrid',
        salary_min: jobPost?.salary_min || '',
        salary_max: jobPost?.salary_max || '',
        salary_type: jobPost?.salary_type || 'monthly',
        location: jobPost?.location || '',
        barangay: jobPost?.barangay || '',
        municipality: jobPost?.municipality || '',
        province: jobPost?.province || 'Southern Leyte',
        description: jobPost?.description || '',
        qualifications: jobPost?.qualifications || '',
        responsibilities: jobPost?.responsibilities || '',
        required_skills: jobPost?.required_skills || [],
        number_of_vacancies: jobPost?.number_of_vacancies || 1,
        application_deadline: jobPost?.application_deadline || '',
    });

    const submit = () => {
        put(`/employer/job-posts/${jobPost.id}`, {
            preserveScroll: true,
        });
    };

    return (
        <EmployerLayout current="Job Posts" title="Edit Job Post" subtitle="Update your listing and resubmit if approval is required">
            <PageHeader title="Edit Job Post" description="Update the role details below. Major changes to approved jobs will be sent back for admin review." />
            <Stepper steps={['Job details', 'Requirements', 'Publishing']} currentStep={1} />
            <div className="space-y-6">
                <FormSection title="Job details">
                    <div className="grid gap-4 md:grid-cols-2">
                        <FieldGroup label="Job title" hint={errors.title}><Input value={data.title} onChange={(event) => setData('title', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Job category" hint={errors.job_category_id}>
                            <Select value={data.job_category_id} onChange={(event) => setData('job_category_id', event.target.value)}>
                                <option value="">Select category</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>{category.name}</option>
                                ))}
                            </Select>
                        </FieldGroup>
                        <FieldGroup label="Employment type" hint={errors.employment_type}>
                            <Select value={data.employment_type} onChange={(event) => setData('employment_type', event.target.value)}>
                                <option value="full_time">Full Time</option>
                                <option value="part_time">Part Time</option>
                                <option value="contract">Contract</option>
                                <option value="internship">Internship</option>
                                <option value="temporary">Temporary</option>
                            </Select>
                        </FieldGroup>
                        <FieldGroup label="Work setup" hint={errors.work_setup}>
                            <Select value={data.work_setup} onChange={(event) => setData('work_setup', event.target.value)}>
                                <option value="onsite">Onsite</option>
                                <option value="remote">Remote</option>
                                <option value="hybrid">Hybrid</option>
                            </Select>
                        </FieldGroup>
                        <FieldGroup label="Salary min" hint={errors.salary_min}><Input type="number" min="0" value={data.salary_min} onChange={(event) => setData('salary_min', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Salary max" hint={errors.salary_max}><Input type="number" min="0" value={data.salary_max} onChange={(event) => setData('salary_max', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Salary type" hint={errors.salary_type}>
                            <Select value={data.salary_type} onChange={(event) => setData('salary_type', event.target.value)}>
                                <option value="monthly">Monthly</option>
                                <option value="daily">Daily</option>
                                <option value="hourly">Hourly</option>
                                <option value="project_based">Project Based</option>
                            </Select>
                        </FieldGroup>
                        <FieldGroup label="Location" hint={errors.location}><Input value={data.location} onChange={(event) => setData('location', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Municipality" hint={errors.municipality}><Input value={data.municipality} onChange={(event) => setData('municipality', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Barangay" hint={errors.barangay}><Input value={data.barangay} onChange={(event) => setData('barangay', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Province" hint={errors.province}><Input value={data.province} onChange={(event) => setData('province', event.target.value)} /></FieldGroup>
                    </div>
                </FormSection>
                <FormSection title="Requirements">
                    <div className="space-y-4">
                        <FieldGroup label="Description" hint={errors.description}><Textarea value={data.description} onChange={(event) => setData('description', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Qualifications" hint={errors.qualifications}><Textarea value={data.qualifications} onChange={(event) => setData('qualifications', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Responsibilities" hint={errors.responsibilities}><Textarea value={data.responsibilities} onChange={(event) => setData('responsibilities', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Required skills" hint={errors.required_skills}>
                            <SkillTagInput skills={data.required_skills} onChange={(skills) => setData('required_skills', skills)} />
                        </FieldGroup>
                    </div>
                </FormSection>
                <FormSection title="Publishing">
                    <div className="grid gap-4 md:grid-cols-2">
                        <FieldGroup label="Number of vacancies" hint={errors.number_of_vacancies}><Input type="number" min="1" value={data.number_of_vacancies} onChange={(event) => setData('number_of_vacancies', event.target.value)} /></FieldGroup>
                        <FieldGroup label="Application deadline" hint={errors.application_deadline}><Input type="date" value={data.application_deadline || ''} onChange={(event) => setData('application_deadline', event.target.value)} /></FieldGroup>
                    </div>
                </FormSection>
                <div className="flex flex-wrap justify-end gap-3">
                    <Button onClick={submit} loading={processing} disabled={processing}>Save Changes</Button>
                </div>
            </div>
        </EmployerLayout>
    );
}
