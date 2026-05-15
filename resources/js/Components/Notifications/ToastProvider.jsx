import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { usePage } from '@inertiajs/react';
import { AnimatePresence } from 'framer-motion';
import Toast from './Toast';

const ToastContext = createContext({
    addToast: () => {},
});

export function ToastProvider({ children }) {
    const { flash = {} } = usePage().props;
    const [toasts, setToasts] = useState([]);
    const lastFlashSignatureRef = useRef(null);

    const addToast = (toast) => {
        const id = Date.now() + Math.random();
        setToasts((current) => [...current, { id, type: 'success', ...toast }]);
    };

    const removeToast = (id) => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
    };

    useEffect(() => {
        if (!toasts.length) {
            return undefined;
        }

        const timer = window.setTimeout(() => {
            removeToast(toasts[0].id);
        }, 3200);

        return () => window.clearTimeout(timer);
    }, [toasts]);

    useEffect(() => {
        const entries = [
            flash.success ? ['success', flash.success] : null,
            flash.error ? ['error', flash.error] : null,
            flash.warning ? ['info', flash.warning] : null,
        ].filter(Boolean);

        const signature = JSON.stringify(entries);

        if (!entries.length || signature === lastFlashSignatureRef.current) {
            return;
        }

        lastFlashSignatureRef.current = signature;

        entries.forEach(([type, title]) => {
            addToast({ title, type });
        });
    }, [flash.error, flash.success, flash.warning]);

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-full max-w-sm flex-col gap-3">
                <AnimatePresence>
                    {toasts.map((toast) => (
                        <div key={toast.id} className="pointer-events-auto">
                            <Toast toast={toast} onClose={removeToast} />
                        </div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    return useContext(ToastContext);
}
