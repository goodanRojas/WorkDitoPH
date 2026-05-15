import { Link, usePage } from '@inertiajs/react';
import BrandLogo from './BrandLogo';
import Button from '../UI/Button';

export default function PublicNavbar() {
    const { auth } = usePage().props;

    return (
        <header className="sticky top-0 z-30 border-b border-white/70 bg-white/80 backdrop-blur-xl">
            <div className="section-shell flex items-center justify-between gap-4 py-4">
                <BrandLogo />
                <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex">
                    <a href="#about" className="transition hover:text-slate-900">About</a>
                    <a href="#services" className="transition hover:text-slate-900">Services</a>
                    <a href="#features" className="transition hover:text-slate-900">Features</a>
                    <a href="#blogs" className="transition hover:text-slate-900">Blogs</a>
                    <a href="#contact" className="transition hover:text-slate-900">Contact</a>
                </nav>
                <div className="flex items-center gap-2">
                    <Link href={auth.user ? route('dashboard') : route('login')}>
                        <Button variant="secondary" size="sm">
                            {auth.user ? 'Dashboard' : 'Login'}
                        </Button>
                    </Link>
                    <Link href="/register/select">
                        <Button size="sm">Register</Button>
                    </Link>
                </div>
            </div>
        </header>
    );
}
