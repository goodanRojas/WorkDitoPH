import Card from './Card';
import Checkbox from './Checkbox';
import Select from './Select';
import Input from './Input';

export default function FilterPanel({ filters = {}, categories = [], onChange, onSubmit }) {
    return (
        <Card className="space-y-6 p-5">
            <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">Job Type</h3>
                <div className="space-y-3">
                    {[
                        ['full_time', 'Full Time'],
                        ['part_time', 'Part Time'],
                        ['contract', 'Contract'],
                        ['internship', 'Internship'],
                    ].map(([value, label]) => (
                        <Checkbox
                            key={value}
                            label={label}
                            checked={filters.employment_type === value}
                            onChange={() => onChange?.('employment_type', filters.employment_type === value ? '' : value)}
                        />
                    ))}
                </div>
            </div>
            <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">Work Setup</h3>
                <Select value={filters.work_setup || ''} onChange={(event) => onChange?.('work_setup', event.target.value)}>
                    <option value="">All setups</option>
                    <option value="onsite">Onsite</option>
                    <option value="remote">Remote</option>
                    <option value="hybrid">Hybrid</option>
                </Select>
            </div>
            <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900">Category</h3>
                <Select value={filters.category || ''} onChange={(event) => onChange?.('category', event.target.value)}>
                    <option value="">All categories</option>
                    {categories.map((category) => (
                        <option key={category.id || category.name} value={category.name}>
                            {category.name}
                        </option>
                    ))}
                </Select>
            </div>
            <button
                type="button"
                onClick={onSubmit}
                className="w-full rounded-2xl bg-primary-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-primary-700"
            >
                Apply Filters
            </button>
        </Card>
    );
}
