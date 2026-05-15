import Card from '../UI/Card';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

const testimonials = [
    {
        name: 'Fresh Graduate',
        role: 'Job Seeker',
        quote: 'Seeing verified local jobs with clearer salary and qualifications gave me more confidence to apply.',
    },
    {
        name: 'Local Employer',
        role: 'Hiring Manager',
        quote: 'WorkDitoPH helps us save time compared to relying only on Facebook groups and word-of-mouth hiring.',
    },
    {
        name: 'Training Provider',
        role: 'Community Partner',
        quote: 'Listing our programs in one place increased inquiries and made our training more visible to the right people.',
    },
];

export default function TestimonialsSection() {
    return (
        <SectionReveal className="section-shell py-12">
            <SectionHeader
                eyebrow="Testimonials"
                title="What early users value most"
                description="Sample feedback grounded in the MVP direction of the platform."
            />
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {testimonials.map((testimonial) => (
                    <Card key={testimonial.name + testimonial.role} className="p-6">
                        <p className="text-base leading-8 text-slate-600">"{testimonial.quote}"</p>
                        <div className="mt-6">
                            <p className="font-semibold text-slate-900">{testimonial.name}</p>
                            <p className="text-sm text-slate-500">{testimonial.role}</p>
                        </div>
                    </Card>
                ))}
            </div>
        </SectionReveal>
    );
}
