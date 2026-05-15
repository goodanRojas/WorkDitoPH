import { BadgeCheck, Building, Clock3, Handshake, MapPinned, Network, ShieldCheck, Sparkles } from 'lucide-react';
import Card from '../UI/Card';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

const reasons = [
    { icon: MapPinned, title: 'Localized for Southern Leyte' },
    { icon: ShieldCheck, title: 'Verified jobs and employers' },
    { icon: Handshake, title: 'TESDA/LGU partnership potential' },
    { icon: Sparkles, title: 'Career support, not just job posting' },
    { icon: BadgeCheck, title: 'Helps reduce skills mismatch' },
    { icon: Network, title: 'Supports community-based employment' },
    { icon: Clock3, title: 'Saves time for applicants and employers' },
    { icon: Building, title: 'Builds a sustainable local employment ecosystem' },
];

export default function WhyChooseSection() {
    return (
        <SectionReveal className="section-shell py-12">
            <div className="surface-card p-8 md:p-10">
                <SectionHeader
                    eyebrow="Why Choose WorkDitoPH"
                    title="A hiring platform designed around trust, locality, and long-term impact"
                />
                <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {reasons.map((reason) => (
                        <Card key={reason.title} className="p-5" hover>
                            <reason.icon className="h-5 w-5 text-primary-600" />
                            <p className="mt-4 font-medium text-slate-800">{reason.title}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </SectionReveal>
    );
}
