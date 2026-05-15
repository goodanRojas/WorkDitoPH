import { UploadCloud } from 'lucide-react';

export default function FileUploadBox({ title = 'Upload file', description = 'Drag and drop or browse files.' }) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
            <div className="rounded-2xl bg-white p-3 shadow-sm">
                <UploadCloud className="h-6 w-6 text-primary-600" />
            </div>
            <div>
                <p className="font-medium text-slate-900">{title}</p>
                <p className="mt-1 text-sm text-slate-500">{description}</p>
            </div>
        </div>
    );
}
