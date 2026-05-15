import { motion } from 'framer-motion';
import Card from './Card';

export default function StatCard({ icon: Icon, label, value, helper }) {
    return (
        <Card className="p-5" hover>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start justify-between gap-4"
            >
                <div>
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
                    {helper && <p className="mt-2 text-xs font-medium text-success-600">{helper}</p>}
                </div>
                {Icon && (
                    <div className="rounded-2xl bg-primary-100 p-3 text-primary-700">
                        <Icon className="h-5 w-5" />
                    </div>
                )}
            </motion.div>
        </Card>
    );
}
