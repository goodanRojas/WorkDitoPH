import { Bell, Bookmark, BriefcaseBusiness, LayoutDashboard, MessageSquareHeart, SearchCheck, ShieldCheck, UserRoundCog, Users2, WalletCards, Wrench } from 'lucide-react';
import Card from '../UI/Card';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

const features = [
    { icon: ShieldCheck, title: 'Verified job listings' },
    { icon: LayoutDashboard, title: 'Job seeker dashboard' },
    { icon: BriefcaseBusiness, title: 'Employer dashboard' },
    { icon: SearchCheck, title: 'Applicant screening' },
    { icon: Wrench, title: 'Certified skills and training records' },
    { icon: Bookmark, title: 'Saved jobs' },
    { icon: UserRoundCog, title: 'Job applications tracking' },
    { icon: MessageSquareHeart, title: 'Mentorship support' },
    { icon: Bell, title: 'Notifications' },
    { icon: WalletCards, title: 'Subscription plans for employers' },
    { icon: Users2, title: 'Admin monitoring and verification tools' },
];

export default function FeaturesSection() {
    return (
        <SectionReveal id="features" className="section-shell py-12">
            <div className="surface-card p-8 md:p-10">
                <SectionHeader
                    eyebrow="Core Features"
                    title="MVP tools designed for practical hiring outcomes"
                    description="These features support transparency, verification, tracking, and stronger employer-applicant matching."
                />
                <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {features.map((feature) => (
                        <div key={feature.title} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4">
                            <div className="rounded-2xl bg-primary-50 p-3 text-primary-600">
                                <feature.icon className="h-5 w-5" />
                            </div>
                            <p className="font-medium text-slate-800">{feature.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </SectionReveal>
    );
}
