import { Banknote, BriefcaseBusiness, FileQuestion, GraduationCap, SearchX, UsersRound } from 'lucide-react';
import Card from '../UI/Card';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

const problems = [
    { icon: BriefcaseBusiness, title: 'Limited local job opportunities', description: 'Many applicants struggle to find timely, organized, and accessible job openings near their communities.' },
    { icon: SearchX, title: 'Scattered job postings', description: 'Openings are often spread across Facebook groups, referrals, tarpaulins, and word-of-mouth instead of one clear platform.' },
    { icon: FileQuestion, title: 'Unclear salary and qualifications', description: 'Applicants often waste time applying to jobs without transparent salary, requirements, or role expectations.' },
    { icon: GraduationCap, title: 'Skills mismatch', description: 'Employers need qualified talent, but job seekers may not know which skills or certifications match local demand.' },
    { icon: UsersRound, title: 'Lack of certification and career guidance', description: 'Fresh graduates, ALS completers, and skilled workers need training visibility, mentorship, and preparation support.' },
    { icon: Banknote, title: 'Wasted time and transportation costs', description: 'Applicants often spend money traveling for leads that could have been filtered or verified online first.' },
];

export default function ProblemSection() {
    return (
        <SectionReveal className="section-shell py-12">
            <SectionHeader
                eyebrow="The Problem"
                title="WorkDitoPH was built to solve real local hiring pain points"
                description="From scattered job information to weak employer-applicant matching, these are the daily barriers the platform is designed to address."
            />
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {problems.map((problem) => (
                    <Card key={problem.title} className="p-6" hover>
                        <div className="rounded-2xl bg-rose-50 p-3 text-rose-600">
                            <problem.icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-5 text-lg font-semibold text-slate-900">{problem.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-slate-500">{problem.description}</p>
                    </Card>
                ))}
            </div>
        </SectionReveal>
    );
}
