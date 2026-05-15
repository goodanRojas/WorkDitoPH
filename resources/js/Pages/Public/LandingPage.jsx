import PublicLayout from '../../Components/Layouts/PublicLayout';
import LandingHero from '../../Components/Landing/LandingHero';
import AboutSection from '../../Components/Landing/AboutSection';
import ProblemSection from '../../Components/Landing/ProblemSection';
import HowItWorksSection from '../../Components/Landing/HowItWorksSection';
import ServicesSection from '../../Components/Landing/ServicesSection';
import FeaturesSection from '../../Components/Landing/FeaturesSection';
import UserSegmentsSection from '../../Components/Landing/UserSegmentsSection';
import WhyChooseSection from '../../Components/Landing/WhyChooseSection';
import ImpactStatsSection from '../../Components/Landing/ImpactStatsSection';
import TestimonialsSection from '../../Components/Landing/TestimonialsSection';
import BlogPreviewSection from '../../Components/Landing/BlogPreviewSection';
import PartnersSection from '../../Components/Landing/PartnersSection';
import TeamSection from '../../Components/Landing/TeamSection';
import FAQSection from '../../Components/Landing/FAQSection';
import ContactSection from '../../Components/Landing/ContactSection';
import JobCard from '../../Components/Cards/JobCard';
import SectionHeader from '../../Components/UI/SectionHeader';
import SectionReveal from '../../Components/Landing/SectionReveal';

export default function LandingPage({
    featuredJobs = [],
    latestJobs = [],
    jobCategories = [],
    platformStats = [],
    featuredEmployers = [],
}) {
    return (
        <PublicLayout>
            <LandingHero featuredJobs={featuredJobs} platformStats={platformStats} />
            <AboutSection />
            <ProblemSection />
            <HowItWorksSection />
            <ServicesSection />
            <FeaturesSection />
            <UserSegmentsSection />
            <WhyChooseSection />

            <SectionReveal className="section-shell py-12">
                <SectionHeader
                    eyebrow="Featured Jobs"
                    title="Local opportunities already open for applications"
                    description="Explore verified roles with clearer salary, qualifications, and hiring details."
                />
                <div className="mt-8 grid gap-5 lg:grid-cols-3">
                    {latestJobs.slice(0, 3).map((job) => (
                        <JobCard key={job.id} job={job} detailsHref={`/jobs/${job.id}`} showSave={false} showApply={false} />
                    ))}
                </div>
            </SectionReveal>

            <SectionReveal className="section-shell py-12">
                <SectionHeader
                    eyebrow="Local Sectors"
                    title="Built around the work Southern Leyte communities actually need"
                />
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {jobCategories.map((category) => (
                        <div key={category} className="rounded-3xl border border-slate-200 bg-white px-5 py-5 text-center font-medium text-slate-800 shadow-sm">
                            {category}
                        </div>
                    ))}
                </div>
            </SectionReveal>

            {featuredEmployers.length > 0 && (
                <SectionReveal className="section-shell py-12">
                    <SectionHeader
                        eyebrow="Partner Employers"
                        title="Verified local employers building opportunities close to home"
                    />
                    <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                        {featuredEmployers.map((employer) => (
                            <div key={employer.id} className="surface-card p-6">
                                <h3 className="text-lg font-semibold text-slate-900">{employer.companyName}</h3>
                                <p className="mt-2 text-sm text-slate-500">{employer.municipality}, {employer.province}</p>
                                <p className="mt-4 text-sm leading-7 text-slate-500">{employer.companyDescription || 'Verified employer profile ready to connect with qualified local talent.'}</p>
                            </div>
                        ))}
                    </div>
                </SectionReveal>
            )}

            <ImpactStatsSection />
            <TestimonialsSection />
            <BlogPreviewSection />
            <PartnersSection />
            <TeamSection />
            <FAQSection />
            <ContactSection />
        </PublicLayout>
    );
}
