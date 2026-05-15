import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Download, Eye, FileText, Image as ImageIcon, Upload } from 'lucide-react';
import Button from './Button';
import Card from './Card';
import Badge from './Badge';
import FilePreviewModal from '../Modals/FilePreviewModal';

function inferSelectedFile(selectedFile, existingFile, label) {
    if (!selectedFile) {
        return existingFile ? { ...existingFile, label } : null;
    }

    const mimeType = selectedFile.type || 'application/octet-stream';
    const extension = selectedFile.name.split('.').pop()?.toLowerCase() || '';
    const isImage = mimeType.startsWith('image/');
    const isPdf = mimeType === 'application/pdf' || extension === 'pdf';

    return {
        label,
        filename: selectedFile.name,
        extension,
        mimeType,
        type: isImage ? 'image' : (isPdf ? 'pdf' : 'document'),
        isImage,
        isPdf,
        isTemporary: true,
    };
}

export default function FilePreviewCard({ label, existingFile = null, selectedFile = null, emptyMessage = 'No file uploaded yet.' }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [objectUrl, setObjectUrl] = useState(null);

    useEffect(() => {
        if (!selectedFile || (!selectedFile.type?.startsWith('image/') && selectedFile.type !== 'application/pdf')) {
            setObjectUrl(null);
            return undefined;
        }

        const nextUrl = URL.createObjectURL(selectedFile);
        setObjectUrl(nextUrl);

        return () => URL.revokeObjectURL(nextUrl);
    }, [selectedFile]);

    const file = useMemo(() => {
        const resolved = inferSelectedFile(selectedFile, existingFile, label);
        if (!resolved) {
            return null;
        }

        return {
            ...resolved,
            previewUrl: resolved.isTemporary ? objectUrl : resolved.previewUrl,
            downloadUrl: resolved.isTemporary ? objectUrl : resolved.downloadUrl,
        };
    }, [existingFile, label, objectUrl, selectedFile]);

    const Icon = file?.isImage ? ImageIcon : FileText;

    if (!file) {
        return (
            <Card className="space-y-3 p-4">
                <div className="flex items-center gap-3 text-slate-700">
                    <Upload className="h-4 w-4 text-primary-600" />
                    <p className="text-sm font-medium">{label}</p>
                </div>
                <p className="text-sm text-slate-500">{emptyMessage}</p>
            </Card>
        );
    }

    return (
        <>
            <Card className="space-y-4 p-4">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="rounded-2xl bg-primary-50 p-3 text-primary-600">
                            <Icon className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-slate-900">{label}</p>
                            <p className="text-sm text-slate-500">{file.filename}</p>
                        </div>
                    </div>
                    <Badge tone={file.isTemporary ? 'amber' : 'blue'}>
                        {file.isTemporary ? 'New file selected' : (file.isPdf ? 'PDF' : (file.isImage ? 'Image' : 'Document'))}
                    </Badge>
                </div>

                {file.isImage && file.previewUrl ? (
                    <button type="button" onClick={() => setModalOpen(true)} className="block overflow-hidden rounded-3xl border border-slate-200">
                        <img src={file.previewUrl} alt={file.filename} className="h-40 w-full object-cover" />
                    </button>
                ) : (
                    <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                        {file.isPdf
                            ? 'PDF file ready to preview.'
                            : 'Preview is not available for this file type. You can open or download it instead.'}
                    </div>
                )}

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span>{file.mimeType || file.type}</span>
                    {file.uploadedAt && <span>Updated {file.uploadedAt}</span>}
                </div>

                {file.isTemporary && (
                    <div className="flex items-start gap-2 rounded-2xl bg-amber-50 px-3 py-2 text-sm text-amber-700">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <p>New file selected. Save changes to upload and replace the existing file.</p>
                    </div>
                )}

                <div className="flex flex-wrap gap-3">
                    {(file.isImage || file.isPdf) && file.previewUrl && (
                        <Button type="button" variant="secondary" size="sm" onClick={() => setModalOpen(true)}>
                            <Eye className="h-4 w-4" />
                            Preview
                        </Button>
                    )}
                    {file.downloadUrl && (
                        <Button as="a" href={file.downloadUrl} target="_blank" rel="noreferrer" variant="secondary" size="sm">
                            <Download className="h-4 w-4" />
                            {file.isTemporary ? 'Open file' : 'Download'}
                        </Button>
                    )}
                </div>
            </Card>

            <FilePreviewModal open={modalOpen} onClose={() => setModalOpen(false)} file={file} />
        </>
    );
}
