import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';
import { cn } from '../../utils/cn';

const faqs = [
    { question: 'What is WorkDitoPH?', answer: 'WorkDitoPH is a localized employment platform that connects job seekers, employers, and training providers across Southern Leyte.' },
    { question: 'Who can use WorkDitoPH?', answer: 'Fresh graduates, students, skilled workers, ALS completers, employers, training providers, and local partner institutions can all benefit from the platform.' },
    { question: 'Is WorkDitoPH only for Southern Leyte?', answer: 'The platform is designed specifically for Southern Leyte and nearby local communities, with a strong focus on localized employment support.' },
    { question: 'Can employers post jobs?', answer: 'Yes. Employers can create profiles, post jobs, review applicants, and manage hiring workflows through their dashboard.' },
    { question: 'Does WorkDitoPH support TESDA certifications?', answer: 'Yes. The platform is designed to support TESDA-linked training visibility and certification-based employability.' },
    { question: 'Can fresh graduates apply?', answer: 'Yes. WorkDitoPH is built to support fresh graduates and first-time job seekers looking for local opportunities.' },
    { question: 'Are jobs verified?', answer: 'The platform is designed around verified jobs and employer review workflows to improve trust and transparency.' },
    { question: 'How can training providers join?', answer: 'Training providers can participate through program listings, partnerships, community outreach, and certification support workflows.' },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <SectionReveal className="section-shell py-12">
            <SectionHeader
                eyebrow="FAQ"
                title="Common questions about WorkDitoPH"
            />
            <div className="mt-8 space-y-4">
                {faqs.map((faq, index) => {
                    const open = openIndex === index;

                    return (
                        <div key={faq.question} className="rounded-3xl border border-slate-200 bg-white px-5 py-5 shadow-sm">
                            <button
                                type="button"
                                onClick={() => setOpenIndex(open ? -1 : index)}
                                className="flex w-full items-center justify-between gap-4 text-left"
                            >
                                <span className="font-semibold text-slate-900">{faq.question}</span>
                                <ChevronDown className={cn('h-5 w-5 text-slate-400 transition', open && 'rotate-180')} />
                            </button>
                            {open && <p className="mt-4 text-sm leading-7 text-slate-500">{faq.answer}</p>}
                        </div>
                    );
                })}
            </div>
        </SectionReveal>
    );
}
