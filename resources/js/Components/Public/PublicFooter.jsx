import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    BriefcaseBusiness,
    Building2,
    GraduationCap,
    Mail,
    MapPin,
    ShieldCheck,
    Users,
} from 'lucide-react';
import BrandLogo from '../Navigation/BrandLogo';
import Badge from '../UI/Badge';

const platformLinks = [
    { label: 'Find Jobs', href: '/jobs' },
    { label: 'Post a Job', href: '/register/select' },
    { label: 'Saved Jobs', href: '/login' },
    { label: 'My Applications', href: '/login' },
    { label: 'Employer Dashboard', href: '/login' },
];

const careerLinks = [
    { label: 'Certifications', href: '/#services' },
    { label: 'Mentorship', href: '/#services' },
    { label: 'Resume Preparation', href: '/#services' },
    { label: 'Interview Guidance', href: '/#services' },
    { label: 'Training Programs', href: '/#services' },
    { label: 'Job Fairs', href: '/#services' },
];

const companyLinks = [
    { label: 'About Us', href: '/#about' },
    { label: 'Services', href: '/#services' },
    { label: 'Features', href: '/#features' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Blogs', href: '/#blogs' },
    { label: 'Contact Us', href: '/#contact' },
];

const partnerLinks = [
    { label: 'TESDA Partners', href: '/#partners' },
    { label: 'LGUs', href: '/#partners' },
    { label: 'Schools & Universities', href: '/#partners' },
    { label: 'Local SMEs', href: '/#partners' },
    { label: 'Training Providers', href: '/#partners' },
    { label: 'Community Organizations', href: '/#partners' },
];

const socialLinks = [
    { label: 'Facebook', href: '#footer' },
    { label: 'LinkedIn', href: '#footer' },
    { label: 'Email', href: 'mailto:support@workditoph.com' },
];

function FooterColumn({ icon: Icon, title, links }) {
    return (
        <div>
            <div className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-primary-600" />
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{title}</p>
            </div>
            <div className="mt-4 grid gap-3 text-sm text-slate-600">
                {links.map((item) => (
                    item.href.startsWith('mailto:') ? (
                        <a key={item.label} href={item.href} className="transition hover:text-slate-900">
                            {item.label}
                        </a>
                    ) : (
                        <Link key={item.label} href={item.href} className="transition hover:text-slate-900">
                            {item.label}
                        </Link>
                    )
                ))}
            </div>
        </div>
    );
}

export default function PublicFooter() {
    const currentYear = new Date().getFullYear();

    return (
        <motion.footer
            id="footer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="border-t border-slate-200/80 bg-gradient-to-b from-white/95 via-primary-50/40 to-white py-12"
        >
            <div className="section-shell">
                <div className="mb-8 h-px w-full bg-gradient-to-r from-transparent via-primary-200 to-transparent" />

                <div className="grid gap-10 xl:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr_0.8fr_1fr]">
                    <div className="space-y-5">
                        <BrandLogo />
                        <Badge tone="blue">Built for Southern Leyte</Badge>
                        <div className="space-y-3">
                            <p className="text-lg font-semibold leading-8 text-slate-900">
                                WorkDitoPH: Connecting Local Talent, Building Local Futures.
                            </p>
                            <p className="max-w-md text-sm leading-7 text-slate-500">
                                A localized employment platform helping Southern Leyte job seekers, employers, and training providers connect through verified opportunities, certifications, and career support.
                            </p>
                        </div>
                    </div>

                    <FooterColumn icon={BriefcaseBusiness} title="Platform" links={platformLinks} />
                    <FooterColumn icon={GraduationCap} title="Career Support" links={careerLinks} />
                    <FooterColumn icon={Building2} title="Company" links={companyLinks} />
                    <FooterColumn icon={Users} title="Partners" links={partnerLinks} />

                    <div>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="h-4 w-4 text-primary-600" />
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Contact</p>
                        </div>
                        <div className="mt-4 space-y-4 text-sm text-slate-600">
                            <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-4 w-4 text-primary-600" />
                                <span>Southern Leyte, Philippines</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <Mail className="mt-0.5 h-4 w-4 text-primary-600" />
                                <a href="mailto:support@workditoph.com" className="transition hover:text-slate-900">
                                    support@workditoph.com
                                </a>
                            </div>
                            <div className="grid gap-2">
                                {socialLinks.map((item) => (
                                    item.href.startsWith('mailto:') ? (
                                        <a key={item.label} href={item.href} className="transition hover:text-slate-900">
                                            {item.label}
                                        </a>
                                    ) : (
                                        <Link key={item.label} href={item.href} className="transition hover:text-slate-900">
                                            {item.label}
                                        </Link>
                                    )
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
                    <div className="space-y-1">
                        <p>&copy; {currentYear} WorkDitoPH. All rights reserved.</p>
                        <p>Empowering local talent. Strengthening local communities.</p>
                    </div>
                    <div className="flex flex-wrap gap-5">
                        <Link href="/#footer" className="transition hover:text-slate-900">Privacy Policy</Link>
                        <Link href="/#footer" className="transition hover:text-slate-900">Terms and Conditions</Link>
                    </div>
                </div>
            </div>
        </motion.footer>
    );
}
