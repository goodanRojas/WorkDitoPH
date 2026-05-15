import { Tab } from '@headlessui/react';
import { cn } from '../../utils/cn';

export default function Tabs({ tabs = [] }) {
    return (
        <Tab.Group>
            <Tab.List className="flex flex-wrap gap-2 rounded-2xl bg-slate-100 p-1">
                {tabs.map((tab) => (
                    <Tab
                        key={tab.label}
                        className={({ selected }) =>
                            cn(
                                'rounded-2xl px-4 py-2 text-sm font-medium transition focus:outline-none',
                                selected
                                    ? 'bg-white text-slate-900 shadow-sm'
                                    : 'text-slate-500 hover:text-slate-700',
                            )
                        }
                    >
                        {tab.label}
                    </Tab>
                ))}
            </Tab.List>
            <Tab.Panels className="mt-4">
                {tabs.map((tab) => (
                    <Tab.Panel key={tab.label}>{tab.content}</Tab.Panel>
                ))}
            </Tab.Panels>
        </Tab.Group>
    );
}
