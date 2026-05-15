import { Link } from '@inertiajs/react';
import { ArrowRight, BadgeCheck, BriefcaseBusiness, GraduationCap, MapPinned, Users2 } from 'lucide-react';
import Button from '../UI/Button';
import Badge from '../UI/Badge';
import Card from '../UI/Card';
import JobCard from '../Cards/JobCard';
import SectionReveal from './SectionReveal';

export default function LandingHero({ featuredJobs = [], platformStats = [] }) {
    return (
        <SectionReveal className="section-shell grid gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
            <div className="space-y-8">
                <div className="space-y-4">
                    <Badge tone="blue">WorkDitoPH: Connecting Local Talent, Building Local Futures.</Badge>
                    <div className="space-y-5">
                        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                            A community-driven hiring platform built for Southern Leyte.
                        </h1>
                        <p className="max-w-3xl text-lg leading-8 text-slate-600">
                            A localized employment platform that connects job seekers, employers, and training providers across Southern Leyte
                            through verified jobs, skills development, certifications, and career support.
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-3">
                    <Button as={Link} href="/jobs" size="lg">
                        Find Jobs
                    </Button>
                    <Button as={Link} href="/register/select" size="lg" variant="secondary">
                        Post a Job
                    </Button>
                    <Button as="a" href="#services" size="lg" variant="ghost">
                        Explore Certifications
                    </Button>
                </div>

                <div className="surface-muted flex flex-wrap items-center gap-3 px-4 py-4 text-sm text-slate-600">
                    <BadgeCheck className="h-4 w-4 text-primary-600" />
                    Built for fresh graduates, skilled workers, local employers, TESDA partners, and LGUs.
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {platformStats.map((item) => (
                        <Card key={item.label} className="p-5">
                            <p className="text-3xl font-semibold text-slate-900">{item.value}</p>
                            <p className="mt-2 text-sm text-slate-500">{item.label}</p>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                    {[
                        { icon: MapPinned, title: 'Localized hiring', description: 'Job opportunities centered on Southern Leyte communities.' },
                        { icon: GraduationCap, title: 'Skills support', description: 'Training, certification, and mentorship in one platform.' },
                        { icon: Users2, title: 'Verified connections', description: 'Employers and job seekers can meet through trusted profiles.' },
                    ].map((item) => (
                        <div key={item.title} className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-sm">
                            <item.icon className="h-5 w-5 text-primary-600" />
                            <h3 className="mt-4 font-semibold text-slate-900">{item.title}</h3>
                            <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="space-y-5">
                <Card className="overflow-hidden border-primary-100 bg-white/95 p-5 shadow-[0_25px_80px_-32px_rgba(124,58,237,0.28)]">
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary-600">Featured Local Jobs</p>
                            <p className="mt-1 text-sm text-slate-500">Verified openings across Southern Leyte</p>
                        </div>
                        <div className="rounded-2xl bg-primary-100 p-3 text-primary-700">
                            <BriefcaseBusiness className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="space-y-4">
                        {featuredJobs.slice(0, 2).map((job) => (
                            <JobCard key={job.id} job={job} compact detailsHref={`/jobs/${job.id}`} showSave={false} showApply={false} />
                        ))}
                    </div>
                </Card>

                <Card className="grid gap-4 bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-700 p-6 text-white">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary-100">Start local, grow local</p>
                            <h3 className="mt-3 text-2xl font-semibold">From training to employment, all in one journey.</h3>
                        </div>
                        <ArrowRight className="mt-1 h-5 w-5 text-primary-100" />
                    </div>
                    <p className="text-sm leading-7 text-primary-50/90">
                        WorkDitoPH helps communities connect education, certification, and hiring with less travel, clearer information, and faster local matching.
                    </p>
                </Card>
            </div>
        </SectionReveal>
    );
}
