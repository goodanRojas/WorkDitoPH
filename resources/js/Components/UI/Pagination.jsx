import { Link } from '@inertiajs/react';
import Button from './Button';

export default function Pagination({ paginator = null }) {
    if (!paginator || !paginator.links) {
        return null;
    }

    const from = paginator.from ?? 0;
    const to = paginator.to ?? 0;
    const total = paginator.total ?? 0;
    const formatLabel = (label) => label
        .replace(/&laquo;/g, '«')
        .replace(/&raquo;/g, '»')
        .replace(/&amp;/g, '&')
        .replace(/<[^>]+>/g, '')
        .trim();

    return (
        <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">Showing {from} to {to} of {total} results</p>
            <div className="flex items-center gap-2">
                {paginator.links.map((link, index) => (
                    link.url ? (
                        <Button
                            key={`${link.label}-${index}`}
                            as={Link}
                            href={link.url}
                            preserveScroll
                            variant={link.active ? 'primary' : 'secondary'}
                            size="sm"
                        >
                            {formatLabel(link.label)}
                        </Button>
                    ) : (
                        <Button
                            key={`${link.label}-${index}`}
                            variant={link.active ? 'primary' : 'secondary'}
                            size="sm"
                            disabled
                        >
                            {formatLabel(link.label)}
                        </Button>
                    )
                ))}
            </div>
        </div>
    );
}
