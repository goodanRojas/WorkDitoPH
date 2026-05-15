import { Building2, GraduationCap, School, ShieldEllipsis, UsersRound, Wrench } from 'lucide-react';
import Card from '../UI/Card';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

const segments = [
    { icon: GraduationCap, title: 'Fresh graduates' },
    { icon: School, title: 'Students' },
    { icon: Wrench, title: 'Skilled workers' },
    { icon: ShieldEllipsis, title: 'ALS completers' },
    { icon: UsersRound, title: 'Unemployed individuals' },
    { icon: Building2, title: 'Local SMEs and employers' },
    { icon: School, title: 'TESDA and LGU training providers' },
    { icon: GraduationCap, title: 'Schools and career centers' },
];

export default function UserSegmentsSection() {
    return (
        <SectionReveal className="section-shell py-12">
            <SectionHeader
                eyebrow="Who It’s For"
                title="Built for the people and institutions that power local employment"
                description="WorkDitoPH serves both the workforce and the local organizations that help shape their opportunities."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {segments.map((segment) => (
                    <Card key={segment.title} className="flex items-center gap-4 p-5" hover>
                        <div className="rounded-2xl bg-primary-100 p-3 text-primary-700">
                            <segment.icon className="h-5 w-5" />
                        </div>
                        <p className="font-medium text-slate-800">{segment.title}</p>
                    </Card>
                ))}
            </div>
        </SectionReveal>
    );
}
