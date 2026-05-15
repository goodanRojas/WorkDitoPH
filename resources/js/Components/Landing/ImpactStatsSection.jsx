import { motion } from 'framer-motion';
import Card from '../UI/Card';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

const stats = [
    { value: '30', label: 'MVP test participants' },
    { value: '80%', label: 'Overall satisfaction' },
    { value: '7 / 10', label: 'Graduates actively used free features' },
    { value: '7 / 10', label: 'Employers posted multiple job listings' },
    { value: '6 / 10', label: 'Training providers listed programs' },
    { value: '8 / 10', label: 'Graduates returned to apply again' },
    { value: '7 / 10', label: 'Employers continued posting jobs' },
    { value: '6 / 10', label: 'Graduates recommended the platform' },
];

export default function ImpactStatsSection() {
    return (
        <SectionReveal className="section-shell py-12">
            <SectionHeader
                eyebrow="Validation & Impact"
                title="Early feedback shows strong local relevance"
                description="These MVP indicators reflect early traction among graduates, employers, and training providers."
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45, delay: index * 0.06 }}
                    >
                        <Card className="h-full p-6" hover>
                            <p className="text-4xl font-semibold text-primary-700">{stat.value}</p>
                            <p className="mt-3 text-sm leading-6 text-slate-500">{stat.label}</p>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </SectionReveal>
    );
}
