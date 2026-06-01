import { Link, usePage } from '@inertiajs/react';
import BrandLogo from './BrandLogo';
import { cn } from '../../utils/cn';
import { isNavigationItemActive } from '../../utils/navigation';

export default function AppSidebar({ items = [], current = '', footer = null }) {
    const { currentRouteName } = usePage().props;

    return (
        <aside className="hidden xl:flex sticky top-0 h-screen w-72 flex-col border-r bg-white">
          <div className='flex items-center justify-center pt-4'>
              <BrandLogo />
          </div>
            <div className="flex h-full flex-col p-6">
                <div className="space-y-2">
                {items.map((item) => {
                    const isActive = isNavigationItemActive(item, currentRouteName, current);

                    return (
                        <Link
                            key={item.label}
                            href={item.href || '#'}
                            className={cn(
                                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
                                isActive
                                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20'
                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                            )}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                        </Link>
                    );
                })}
                </div>
                {footer && <div className="mt-auto pt-6">{footer}</div>}
            </div>
        </aside>
    );
}
