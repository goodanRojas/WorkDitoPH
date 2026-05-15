import { ChevronRight } from 'lucide-react';

export default function Breadcrumbs({ items = [] }) {
    return (
        <nav className="flex items-center gap-2 text-sm text-slate-500">
            {items.map((item, index) => (
                <div key={item.label} className="flex items-center gap-2">
                    <span className={index === items.length - 1 ? 'font-medium text-slate-900' : ''}>
                        {item.label}
                    </span>
                    {index !== items.length - 1 && <ChevronRight className="h-4 w-4" />}
                </div>
            ))}
        </nav>
    );
}
