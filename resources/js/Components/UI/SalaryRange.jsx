export default function SalaryRange({ min, max, type = 'monthly' }) {
    const formattedMin = Number(min).toLocaleString();
    const formattedMax = Number(max).toLocaleString();

    return (
        <p className="text-sm font-semibold text-slate-900">
            PHP {formattedMin} - PHP {formattedMax}
            <span className="ml-1 font-normal text-slate-500">/ {type}</span>
        </p>
    );
}
