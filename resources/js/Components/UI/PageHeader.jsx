import { motion } from 'framer-motion';
import Breadcrumbs from './Breadcrumbs';

export default function PageHeader({
    title,
    description,
    breadcrumbs = [],
    action,
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
        >
            {breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="space-y-2">
                    <h1 className="text-3xl font-semibold tracking-tight text-slate-900">{title}</h1>
                    {description && <p className="max-w-2xl text-sm text-slate-500">{description}</p>}
                </div>
                {action}
            </div>
        </motion.div>
    );
}
