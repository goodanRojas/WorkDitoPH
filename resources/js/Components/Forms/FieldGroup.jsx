export default function FieldGroup({ label, children, hint }) {
    return (
        <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">{label}</span>
            {children}
            {hint && <p className="text-xs text-slate-400">{hint}</p>}
        </label>
    );
}
