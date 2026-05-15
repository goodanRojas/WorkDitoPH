import Card from '../UI/Card';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

const partners = ['TESDA', 'LGUs', 'Schools & Universities', 'Local SMEs', 'Training Providers', 'Community Organizations'];

export default function PartnersSection() {
    return (
        <SectionReveal className="section-shell py-12">
            <SectionHeader
                eyebrow="Partners"
                title="Built for collaboration across the local employment ecosystem"
                description="Placeholder partner cards are ready for real logos and institution profiles later."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                {partners.map((partner) => (
                    <Card key={partner} className="flex h-28 items-center justify-center p-4 text-center" hover>
                        <span className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">{partner}</span>
                    </Card>
                ))}
            </div>
        </SectionReveal>
    );
}
