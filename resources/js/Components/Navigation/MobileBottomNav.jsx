import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { cn } from '../../utils/cn';
import { isNavigationItemActive } from '../../utils/navigation';

export default function MobileBottomNav({ items = [], current = '' }) {
    const { currentRouteName } = usePage().props;
    const [pendingHref, setPendingHref] = useState(null);
    const visibleItems = items.filter((item) => item.href);

    if (!visibleItems.length) {
        return null;
    }

    return (
        <nav
            aria-label="Mobile primary navigation"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2 xl:hidden"
        >
            <div className="pointer-events-auto mx-auto flex max-w-md gap-1 overflow-x-auto rounded-3xl border border-slate-200 bg-white/95 p-2 shadow-2xl backdrop-blur supports-[backdrop-filter]:bg-white/85">
                {visibleItems.map((item) => {
                    const isRouteActive = isNavigationItemActive(item, currentRouteName, current);
                    const isPending = pendingHref === item.href;
                    const isActive = isRouteActive || isPending;

                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            aria-label={item.label}
                            aria-current={isRouteActive ? 'page' : undefined}
                            preserveScroll={false}
                            onStart={() => setPendingHref(item.href)}
                            onFinish={() => setPendingHref(null)}
                            className={cn(
                                'flex min-h-14 min-w-[4.5rem] flex-1 touch-manipulation flex-col items-center justify-center gap-1 rounded-2xl px-3 py-2 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
                                isActive
                                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20'
                                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900',
                            )}
                        >
                            <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                            {/* <span className="max-w-full truncate">{item.label}</span> */}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
