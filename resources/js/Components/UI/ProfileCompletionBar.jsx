export default function ProfileCompletionBar({ value = 0 }) {
    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">Profile completion</span>
                <span className="text-slate-500">{value}%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-100">
                <div
                    className="h-3 rounded-full bg-gradient-to-r from-primary-500 to-success-500"
                    style={{ width: `${value}%` }}
                />
            </div>
        </div>
    );
}
