import { BriefcaseBusiness, CheckCircle2, CreditCard, Users2 } from 'lucide-react';
import EmployerLayout from '../../Components/Layouts/EmployerLayout';
import PageHeader from '../../Components/UI/PageHeader';
import StatCard from '../../Components/UI/StatCard';
import Card from '../../Components/UI/Card';
import ApplicantCard from '../../Components/Cards/ApplicantCard';
import QuickActionCard from '../../Components/Cards/QuickActionCard';

export default function EmployerDashboard({ employerProfile, jobPostStats, recentApplicants = [], recentJobPosts = [], subscription = null }) {
    const stats = [
        { label: 'Active job posts', value: jobPostStats?.active || 0, icon: BriefcaseBusiness, helper: `${jobPostStats?.pending || 0} awaiting approval` },
        { label: 'Total applicants', value: jobPostStats?.totalApplicants || 0, icon: Users2, helper: 'Across your listings' },
        { label: 'Shortlisted', value: jobPostStats?.shortlisted || 0, icon: CheckCircle2, helper: 'Ready for interviews' },
        { label: 'Subscription', value: subscription?.name || 'Free Plan', icon: CreditCard, helper: subscription?.status || 'No active renewal' },
    ];

    return (
        <EmployerLayout current="Dashboard" title="Employer Dashboard" subtitle="Manage hiring momentum across your openings">
            <PageHeader title={`Welcome back, ${employerProfile?.contactPerson || 'Employer'}`} description="Here's a clear view of your hiring pipeline and company status." />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {stats.map((item) => (
                    <StatCard key={item.label} icon={item.icon} label={item.label} value={item.value} helper={item.helper} />
                ))}
            </div>
            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                <Card className="space-y-4 p-6">
                    <h3 className="text-xl font-semibold text-slate-900">Company verification status</h3>
                    <p className="text-sm text-slate-500">Your employer account is {employerProfile?.verificationStatus?.toLowerCase() || 'pending'} and visible to local applicants.</p>
                    <div className="surface-muted p-5 text-sm text-slate-600">
                        Verified companies get stronger visibility, better applicant trust, and higher engagement.
                    </div>
                </Card>
                <QuickActionCard
                    icon={CreditCard}
                    title="Upgrade to Pro to feature your job posts"
                    description="Boost visibility for urgent roles and reach more qualified local applicants."
                    actionLabel="Review plans"
                />
            </div>
            <div className="grid gap-6 xl:grid-cols-2">
                <Card className="space-y-4 p-6">
                    <h3 className="text-xl font-semibold text-slate-900">Recent applicants</h3>
                    <div className="space-y-4">
                        {recentApplicants.map((applicant) => (
                            <ApplicantCard key={applicant.id} applicant={applicant} />
                        ))}
                    </div>
                </Card>
                <Card className="space-y-4 p-6">
                    <h3 className="text-xl font-semibold text-slate-900">Recent job posts</h3>
                    <div className="space-y-4">
                        {recentJobPosts.map((job) => (
                            <div key={job.id} className="surface-muted p-4">
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="font-semibold text-slate-900">{job.title}</p>
                                        <p className="text-sm text-slate-500">{job.municipality}</p>
                                    </div>
                                    <span className="rounded-full bg-success-100 px-3 py-1 text-xs font-semibold text-success-700">{job.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </EmployerLayout>
    );
}
