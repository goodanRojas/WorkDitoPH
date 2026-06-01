import { useState } from 'react';
import { BookOpen, BriefcaseBusiness, CheckCircle2, FileCheck2, GraduationCap, Sparkles } from 'lucide-react';
import ApplicantLayout from '../../Components/Layouts/ApplicantLayout';
import PageHeader from '../../Components/UI/PageHeader';
import StatCard from '../../Components/UI/StatCard';
import Card from '../../Components/UI/Card';
import ProfileCompletionBar from '../../Components/UI/ProfileCompletionBar';
import JobCard from '../../Components/Cards/JobCard';
import EmptyState from '../../Components/UI/EmptyState';
import Badge from '../../Components/UI/Badge';
import NotificationsPage from '../Shared/NotificationsPage';
import Button from '../../Components/UI/Button';
import StarRating from '../../Components/UI/StarRating';
import ReviewModal from '../../Components/Modals/ReviewModal';

export default function ApplicantDashboard({
    applicantProfile,
    profileCompletion = 0,
    recommendedJobs = [],
    savedJobsCount = 0,
    applicationStats = [],
    certificationStats = {},
    recentNotifications = [],
    hiredReviewApplications = [],
}) {
    const [selectedReviewApplication, setSelectedReviewApplication] = useState(null);

    return (
        <ApplicantLayout current="Dashboard" title="Applicant Dashboard" subtitle="Track your local job journey in one place">
            <PageHeader title={`Welcome, ${applicantProfile?.first_name || 'Applicant'}`} description="Your next role in Southern Leyte might be one application away." />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {applicationStats.map((item, index) => {
                    const icons = [BriefcaseBusiness, CheckCircle2, Sparkles, BookOpen];
                    const Icon = icons[index] || BriefcaseBusiness;

                    return <StatCard key={item.label} icon={Icon} label={item.label} value={item.value} helper="Updated today" />;
                })}
            </div>
            <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
                <Card className="space-y-5 p-6">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <h3 className="text-xl font-semibold text-slate-900">Profile completion</h3>
                            <p className="mt-1 text-sm text-slate-500">Complete your profile to improve job matching and employer trust.</p>
                        </div>
                        <Badge tone="blue">{profileCompletion}% complete</Badge>
                    </div>
                    <ProfileCompletionBar value={profileCompletion} />
                </Card>
                <Card className="space-y-4 p-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-2xl bg-success-100 p-3 text-success-700">
                            <FileCheck2 className="h-5 w-5" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-slate-900">Certification status</h3>
                            <p className="text-sm text-slate-500">{certificationStats.verified || 0} verified TESDA records</p>
                        </div>
                    </div>
                    <p className="text-sm text-slate-500">Your certifications help employers validate job readiness faster.</p>
                </Card>
            </div>
            <div className="grid gap-6 xl:grid-cols-2">
                <Card className="space-y-5 p-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold text-slate-900">Recommended jobs</h3>
                        <Badge tone="green">Matched to your skills</Badge>
                    </div>
                    <div className="space-y-4">
                        {recommendedJobs.map((job) => (
                            <JobCard key={job.id} job={job} compact />
                        ))}
                    </div>
                </Card>
                <div className="space-y-6">
                    <Card className="space-y-4 p-6">
                        <div className="flex items-center gap-3">
                            <div className="rounded-2xl bg-amber-100 p-3 text-amber-700">
                                <GraduationCap className="h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-900">Mentorship and guidance</h3>
                                <p className="text-sm text-slate-500">Book a local career support session.</p>
                            </div>
                        </div>
                        <p className="text-sm text-slate-500">Connect with admins or training mentors for resume reviews, job preparation, and career advice.</p>
                    </Card>
                    <Card className="space-y-4 p-6">
                        <h3 className="font-semibold text-slate-900">Saved jobs</h3>
                        {savedJobsCount > 0 ? (
                            <p className="text-sm text-slate-500">You currently have {savedJobsCount} saved job(s) to review later.</p>
                        ) : (
                            <EmptyState
                                title="No saved jobs yet."
                                description="Bookmark roles you want to compare later."
                                actionLabel="Browse jobs"
                            />
                        )}
                    </Card>
                </div>
            </div>
            <Card className="space-y-5 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h3 className="text-xl font-semibold text-slate-900">My Reviews</h3>
                        <p className="mt-1 text-sm text-slate-500">Rate companies after a successful hired application.</p>
                    </div>
                    <Badge tone="blue">{hiredReviewApplications.length} hired job{hiredReviewApplications.length === 1 ? '' : 's'}</Badge>
                </div>
                {hiredReviewApplications.length > 0 ? (
                    <div className="space-y-3">
                        {hiredReviewApplications.map((application) => (
                            <div key={application.id} className="surface-muted flex flex-wrap items-center justify-between gap-4 p-4">
                                <div>
                                    <p className="font-semibold text-slate-900">{application.companyName}</p>
                                    <p className="mt-1 text-sm text-slate-500">{application.jobTitle} - Hired {application.hiredAt}</p>
                                    {application.review ? (
                                        <div className="mt-2 flex items-center gap-2">
                                            <StarRating rating={application.review.rating} size="sm" />
                                            <span className="text-xs font-medium text-slate-500">Reviewed</span>
                                        </div>
                                    ) : (
                                        <p className="mt-2 text-xs font-medium text-slate-500">Not reviewed yet</p>
                                    )}
                                </div>
                                {application.review ? (
                                    <Badge tone="green">Reviewed</Badge>
                                ) : (
                                    <Button size="sm" onClick={() => setSelectedReviewApplication(application)}>
                                        Write Review
                                    </Button>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        title="No hired jobs ready for review."
                        description="Reviews appear here after an employer marks your application as hired."
                    />
                )}
            </Card>
            <NotificationsPage notifications={recentNotifications} />
            <ReviewModal
                open={Boolean(selectedReviewApplication)}
                application={selectedReviewApplication}
                onClose={() => setSelectedReviewApplication(null)}
            />
        </ApplicantLayout>
    );
}
