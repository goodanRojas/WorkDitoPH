import { Search, MapPin } from 'lucide-react';
import Input from './Input';
import Button from './Button';

export default function SearchBar({
    keyword = '',
    location = 'Southern Leyte',
    onKeywordChange,
    onLocationChange,
    onSubmit,
    stacked = false,
}) {
    const keywordProps = onKeywordChange
        ? { value: keyword, onChange: onKeywordChange }
        : { defaultValue: keyword };

    const locationProps = onLocationChange
        ? { value: location, onChange: onLocationChange }
        : { defaultValue: location };

    return (
        <div className={`surface-card p-3 ${stacked ? '' : 'max-w-4xl'}`}>
            <div className={`grid gap-3 ${stacked ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-[1.4fr_1fr_auto]'}`}>
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                        placeholder="Job title, keyword, or company"
                        className="border-0 bg-slate-50 pl-10"
                        {...keywordProps}
                    />
                </div>
                <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                        placeholder="Location"
                        className="border-0 bg-slate-50 pl-10"
                        {...locationProps}
                    />
                </div>
                <Button className="w-full lg:w-auto" onClick={onSubmit}>
                    Find Jobs
                </Button>
            </div>
        </div>
    );
}
