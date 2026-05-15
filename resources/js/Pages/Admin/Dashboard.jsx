import { BarChart3, BriefcaseBusiness, ShieldAlert, UserCheck, Users2 } from 'lucide-react';
import AdminLayout from '../../Components/Layouts/AdminLayout';
import PageHeader from '../../Components/UI/PageHeader';
import StatCard from '../../Components/UI/StatCard';
import Card from '../../Components/UI/Card';
import ActivityFeed from '../../Components/Cards/ActivityFeed';

export default function AdminDashboard({ stats = [], recentJobPosts = [], recentUsers = [], reportSummary = [] }) {
    const iconMap = [Users2, UserCheck, UserCheck, ShieldAlert, BriefcaseBusiness, BriefcaseBusiness, ShieldAlert];

    return (
        <AdminLayout current="Dashboard" title="Admin Dashboard" subtitle="Monitor users, jobs, verifications, and platform health">
            <PageHeader title="Platform Overview" description="A high-level summary of activity across applicants, employers, approvals, and reports." />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {stats.map((item, index) => (
                    <StatCard key={item.label} icon={iconMap[index] || BarChart3} label={item.label} value={item.value} helper={item.change} />
                ))}
            </div>
            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                <Card className="space-y-4 p-6">
                    <h3 className="text-xl font-semibold text-slate-900">Recent users</h3>
                    {recentUsers.map((user) => (
                        <div key={user.id} className="flex items-center justify-between rounded-2xl border border-slate-100 px-4 py-3">
                            <div>
                                <p className="font-semibold text-slate-900">{user.name}</p>
                                <p className="text-sm text-slate-500">{user.role} • Joined {user.joined}</p>
                            </div>
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{user.status}</span>
                        </div>
                    ))}
                </Card>
                <ActivityFeed
                    items={reportSummary.map((item) => ({
                        title: `${item.label} reports: ${item.value}`,
                        description: 'Use this space later for a richer moderation and incident timeline.',
                    }))}
                />
            </div>
            <Card className="space-y-4 p-6">
                <h3 className="text-xl font-semibold text-slate-900">Recent job posts</h3>
                {recentJobPosts.map((job) => (
                    <div key={job.id} className="flex items-center justify-between rounded-2xl border border-slate-100 px-4 py-3">
                        <div>
                            <p className="font-semibold text-slate-900">{job.title}</p>
                            <p className="text-sm text-slate-500">{job.employer} • {job.location}</p>
                        </div>
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">{job.status}</span>
                    </div>
                ))}
            </Card>
        </AdminLayout>
    );
}
