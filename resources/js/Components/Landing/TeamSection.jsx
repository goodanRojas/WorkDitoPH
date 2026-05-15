import Card from '../UI/Card';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

const team = [
    { name: 'Mika N. Miole', role: 'CEO', img: 'miole.jpg' },
    { name: 'Alberto Jr. L. Batiao', role: 'CTO', img: 'alberto.jpg' },
    { name: 'Casielyn S. Tabale', role: 'COO', img: 'casielyn.jpg' },
    { name: 'Jerah Bacalla', role: 'CMO', img: 'jerah.jpg' },
];

export default function TeamSection() {
    return (
        <SectionReveal className="section-shell py-12">
            <div className="surface-card p-8 md:p-10">
                <SectionHeader
                    eyebrow="Our Team"
                    title="The people helping shape a more accessible local hiring future"
                    description="At WorkDitoPH, our team combines recruitment, technology, operations, and communication to make local employment accessible, transparent, and future-ready."
                />
                <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {team.map((member) => (
                        <Card key={member.name} className="p-6 text-center" hover>
                            <div className="mx-auto h-24 w-24 overflow-hidden rounded-full bg-slate-100 shadow-md ring-4 ring-white">
                                <img
                                    src={`/storage/team/${member.img}`}
                                    alt={member.name}
                                    className="h-full w-full object-cover object-center"
                                />
                            </div>

                            <h3 className="mt-5 text-lg font-semibold text-slate-900">
                                {member.name}
                            </h3>

                            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-500">
                                {member.role}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </SectionReveal>
    );
}
