import { motion } from 'framer-motion';
import PublicNavbar from '../Navigation/PublicNavbar';
import PublicFooter from '../Public/PublicFooter';
import { ToastProvider } from '../Notifications/ToastProvider';

export default function PublicLayout({ children }) {
    return (
        <ToastProvider>
            <div className="min-h-screen">
                <PublicNavbar />
                <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {children}
                </motion.main>
                <PublicFooter />
            </div>
        </ToastProvider>
    );
}
