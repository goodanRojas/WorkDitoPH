import { motion } from 'framer-motion';

export default function SectionReveal({ children, delay = 0, className = '', ...props }) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay }}
            className={className}
            {...props}
        >
            {children}
        </motion.section>
    );
}
