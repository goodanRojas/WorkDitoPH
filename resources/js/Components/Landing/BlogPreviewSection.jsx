import Card from '../UI/Card';
import SectionHeader from '../UI/SectionHeader';
import Button from '../UI/Button';
import Badge from '../UI/Badge';
import SectionReveal from './SectionReveal';

const articles = [
    {
        title: 'How Fresh Graduates Can Prepare for Their First Local Job',
        excerpt: 'Build a stronger profile, highlight the right skills, and approach local opportunities with more confidence.',
        category: 'Career Readiness',
    },
    {
        title: 'Why TESDA Certifications Improve Employability',
        excerpt: 'Understand how skills-based credentials help employers trust applicant readiness faster.',
        category: 'Certification',
    },
    {
        title: 'How Local Employers Can Find Qualified Talent Faster',
        excerpt: 'Use clearer job descriptions, better screening, and local targeting to improve hiring outcomes.',
        category: 'Employer Guide',
    },
    {
        title: 'Resume Tips for Southern Leyte Job Seekers',
        excerpt: 'Create a resume that communicates practical value, local readiness, and verified strengths.',
        category: 'Resume Tips',
    },
    {
        title: 'The Role of Mentorship in Career Growth',
        excerpt: 'Mentorship can strengthen job readiness, decision-making, and long-term career confidence.',
        category: 'Mentorship',
    },
];

export default function BlogPreviewSection() {
    return (
        <SectionReveal id="blogs" className="section-shell py-12">
            <SectionHeader
                eyebrow="Blog & Resources"
                title="Helpful guides for applicants, employers, and partners"
                description="Structured as a future-ready content section so it can connect to backend articles later."
                action={<Button as="a" href="#contact" variant="secondary">Suggest a topic</Button>}
            />
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
                {articles.map((article) => (
                    <Card key={article.title} className="flex h-full flex-col p-6" hover>
                        <Badge tone="blue">{article.category}</Badge>
                        <h3 className="mt-4 text-xl font-semibold text-slate-900">{article.title}</h3>
                        <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">{article.excerpt}</p>
                        <Button as="a" href="#blogs" variant="ghost" className="mt-5 justify-start px-0">
                            Read more
                        </Button>
                    </Card>
                ))}
            </div>
        </SectionReveal>
    );
}
