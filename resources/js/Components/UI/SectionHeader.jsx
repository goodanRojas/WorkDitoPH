export default function SectionHeader({ eyebrow, title, description, action }) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
                {eyebrow && (
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-600">
                        {eyebrow}
                    </p>
                )}
                <div>
                    <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
                    {description && <p className="mt-2 max-w-2xl text-sm text-slate-500">{description}</p>}
                </div>
            </div>
            {action}
        </div>
    );
}
