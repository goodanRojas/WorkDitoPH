import { BriefcaseBusiness } from 'lucide-react';
import { Link } from '@inertiajs/react';

export default function BrandLogo() {
    return (
        <Link href="/" className="flex items-center gap-3">
            <div className="rounded-2xl bg-primary-600 p-2 text-white shadow-lg shadow-primary-600/25">
                <BriefcaseBusiness className="h-5 w-5" />
            </div>
            <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-600">WorkDitoPH</p>
                <p className="text-xs text-slate-500">Jobs in Southern Leyte</p>
            </div>
        </Link>
    );
}
