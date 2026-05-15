import { HeartHandshake, Map, School } from 'lucide-react';
import Card from '../UI/Card';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

export default function AboutSection() {
    return (
        <SectionReveal id="about" className="section-shell py-12">
            <div className="surface-card p-8 md:p-10">
                <SectionHeader
                    eyebrow="About Us"
                    title="A hiring platform designed around the realities of local communities"
                    description="WorkDitoPH is a community-driven hiring platform created to make job searching accessible, transparent, and efficient for Southern Leyte."
                />
                <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="space-y-5 text-slate-600">
                        <p className="leading-8">
                            It helps job seekers find work closer to home while helping employers reach qualified applicants faster through verified listings,
                            clearer job information, and stronger alignment between skills and opportunities.
                        </p>
                        <div className="rounded-3xl border border-primary-100 bg-primary-50 p-5">
                            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary-600">Mission</p>
                            <p className="mt-3 text-lg font-medium leading-8 text-slate-900">
                                To bridge education, certification, and employment for local communities in Southern Leyte.
                            </p>
                        </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                        {[
                            { icon: HeartHandshake, title: 'Community-driven', description: 'Built to support local applicants, SMEs, schools, and training partners.' },
                            { icon: Map, title: 'Closer to home', description: 'Designed to reduce unnecessary travel and highlight nearby opportunities first.' },
                            { icon: School, title: 'Future-ready', description: 'Connects certifications, job readiness, and career growth into one system.' },
                        ].map((item) => (
                            <Card key={item.title} className="p-5" hover>
                                <item.icon className="h-5 w-5 text-primary-600" />
                                <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
                                <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </SectionReveal>
    );
}
