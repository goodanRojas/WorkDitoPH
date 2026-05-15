import { router } from '@inertiajs/react';
import { useState } from 'react';
import { Link } from '@inertiajs/react';
import EmployerLayout from '../../Components/Layouts/EmployerLayout';
import PageHeader from '../../Components/UI/PageHeader';
import ApplicantCard from '../../Components/Cards/ApplicantCard';
import ApplicantProfileModal from '../../Components/Modals/ApplicantProfileModal';
import Pagination from '../../Components/UI/Pagination';
import Button from '../../Components/UI/Button';

export default function EmployerApplicants({ applications, jobPost = null, canViewApplicantContacts = false }) {
    const [selectedApplicant, setSelectedApplicant] = useState(null);
    const [processingId, setProcessingId] = useState(null);

    const updateStatus = (applicationId, status) => {
        setProcessingId(`${applicationId}:${status}`);
        router.patch(`/employer/applications/${applicationId}/status`, { status }, {
            preserveScroll: true,
            onFinish: () => setProcessingId(null),
        });
    };

    return (
        <EmployerLayout current="Applicants" title="Applicants" subtitle="Review and move candidates through your pipeline">
            <PageHeader
                title={jobPost ? `${jobPost.title} Applicants` : 'Applicant Review'}
                description={jobPost ? `Review applicants for this job post. Current status: ${jobPost.status}.` : 'Shortlist or reject applicants and keep candidates informed in real time.'}
                action={jobPost ? <Button as={Link} href={`/employer/job-posts/${jobPost.id}`} variant="secondary">Back to Job Details</Button> : null}
            />
            <div className="grid gap-5 lg:grid-cols-2">
                {applications.data.map((applicant) => (
                    <ApplicantCard
                        key={applicant.id}
                        applicant={applicant}
                        onView={setSelectedApplicant}
                        onShortlist={() => updateStatus(applicant.id, 'shortlisted')}
                        onReject={() => updateStatus(applicant.id, 'rejected')}
                        processingAction={processingId === `${applicant.id}:shortlisted` ? 'shortlisted' : processingId === `${applicant.id}:rejected` ? 'rejected' : null}
                    />
                ))}
            </div>
            <Pagination paginator={applications} />
            <ApplicantProfileModal
                open={Boolean(selectedApplicant)}
                onClose={() => setSelectedApplicant(null)}
                applicant={selectedApplicant}
                canViewApplicantContacts={canViewApplicantContacts}
            />
        </EmployerLayout>
    );
}
