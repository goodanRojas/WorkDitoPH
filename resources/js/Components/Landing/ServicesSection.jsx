import { FileBadge2, FileSearch2, HandHelping, ListChecks, MapPinned, Presentation, ScrollText, UserRoundSearch } from 'lucide-react';
import Card from '../UI/Card';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

const services = [
    { icon: MapPinned, title: 'Local Job Matching', description: 'Discover relevant opportunities across Southern Leyte with clearer local targeting.' },
    { icon: ScrollText, title: 'Employer Job Posting', description: 'Post verified openings and present complete salary, role, and qualification details.' },
    { icon: UserRoundSearch, title: 'Applicant Profile Creation', description: 'Build profiles around skills, certifications, preferred work, and location.' },
    { icon: FileBadge2, title: 'TESDA-linked Certification Support', description: 'Connect skills development with training and verified certificates.' },
    { icon: HandHelping, title: 'Career Guidance and Mentorship', description: 'Support job seekers with mentorship, confidence-building, and career readiness.' },
    { icon: Presentation, title: 'Resume and Interview Preparation', description: 'Help applicants present themselves better to local employers.' },
    { icon: ListChecks, title: 'Training Provider Program Listings', description: 'Show available programs from TESDA, LGUs, schools, and partner providers.' },
    { icon: FileSearch2, title: 'Local Job Fairs and Community Outreach', description: 'Promote events and initiatives that connect employers and communities directly.' },
];

export default function ServicesSection() {
    return (
        <SectionReveal id="services" className="section-shell py-12">
            <SectionHeader
                eyebrow="Services"
                title="Support beyond job posting"
                description="WorkDitoPH combines hiring, skills development, and career support into one local platform."
            />
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {services.map((service) => (
                    <Card key={service.title} className="h-full p-6" hover>
                        <div className="rounded-2xl bg-primary-100 p-3 text-primary-700">
                            <service.icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-5 text-lg font-semibold text-slate-900">{service.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-slate-500">{service.description}</p>
                    </Card>
                ))}
            </div>
        </SectionReveal>
    );
}
