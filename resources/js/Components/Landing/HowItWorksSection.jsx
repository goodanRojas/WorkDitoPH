import { Award, ClipboardCheck, Handshake, HeartHandshake, SearchCheck, UserRoundPlus } from 'lucide-react';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

const steps = [
    { icon: UserRoundPlus, title: 'Enrollment', description: 'Job seekers, employers, and partners create verified profiles that represent real local opportunities and needs.' },
    { icon: ClipboardCheck, title: 'Assessment', description: 'Applicants can understand their readiness, strengths, and career path through profile and skills evaluation.' },
    { icon: Award, title: 'Certification', description: 'TESDA-linked training and certification pathways help build trust and improve employability.' },
    { icon: SearchCheck, title: 'Job Matching', description: 'Applicants are matched with suitable jobs based on skills, interests, and nearby locations.' },
    { icon: Handshake, title: 'Hiring & Support', description: 'Employers post jobs, review applicants, and move qualified candidates forward efficiently.' },
    { icon: HeartHandshake, title: 'Community Engagement', description: 'Mentorship programs, job fairs, and local outreach build a stronger employment ecosystem.' },
];

export default function HowItWorksSection() {
    return (
        <SectionReveal className="section-shell py-12">
            <div className="surface-card p-8 md:p-10">
                <SectionHeader
                    eyebrow="How It Works"
                    title="A practical pathway from job readiness to local employment"
                    description="WorkDitoPH supports the whole employment journey, not just the final job posting."
                />
                <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {steps.map((step, index) => (
                        <div key={step.title} className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center justify-between gap-4">
                                <div className="rounded-2xl bg-primary-100 p-3 text-primary-700">
                                    <step.icon className="h-5 w-5" />
                                </div>
                                <span className="text-sm font-semibold text-primary-600">0{index + 1}</span>
                            </div>
                            <h3 className="mt-5 text-lg font-semibold text-slate-900">{step.title}</h3>
                            <p className="mt-3 text-sm leading-7 text-slate-500">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </SectionReveal>
    );
}
