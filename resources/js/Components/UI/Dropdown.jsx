import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { MoreVertical } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function Dropdown({ label, items = [], align = 'right' }) {
    return (
        <Menu as="div" className="relative inline-block text-left">
            <Menu.Button className="rounded-2xl border border-slate-200 bg-white p-2 text-slate-500 transition hover:bg-slate-50">
                {label || <MoreVertical className="h-4 w-4" />}
            </Menu.Button>
            <Transition
                as={Fragment}
                enter="transition ease-out duration-150"
                enterFrom="opacity-0 translate-y-2"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-100"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-2"
            >
                <Menu.Items
                    className={cn(
                        'absolute z-20 mt-2 w-52 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl focus:outline-none',
                        align === 'right' ? 'right-0' : 'left-0',
                    )}
                >
                    {items.map((item) => (
                        <Menu.Item key={item.label}>
                            {({ active }) => (
                                <button
                                    type="button"
                                    onClick={item.onClick}
                                    className={cn(
                                        'flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-slate-600',
                                        active && 'bg-slate-100 text-slate-900',
                                    )}
                                >
                                    {item.icon}
                                    <span>{item.label}</span>
                                </button>
                            )}
                        </Menu.Item>
                    ))}
                </Menu.Items>
            </Transition>
        </Menu>
    );
}
