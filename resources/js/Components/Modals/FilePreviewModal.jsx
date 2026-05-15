import BaseModal from './BaseModal';
import Button from '../UI/Button';

export default function FilePreviewModal({ open, onClose, file }) {
    if (!file) {
        return null;
    }

    return (
        <BaseModal
            open={open}
            onClose={onClose}
            title={file.label || file.filename || 'File Preview'}
            footer={(
                <div className="flex flex-wrap justify-end gap-3">
                    {file.downloadUrl && (
                        <Button as="a" href={file.downloadUrl} variant="secondary" target="_blank" rel="noreferrer">
                            Download
                        </Button>
                    )}
                    <Button type="button" onClick={onClose}>Done</Button>
                </div>
            )}
        >
            <div className="space-y-4">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                    {file.isImage && file.previewUrl ? (
                        <img src={file.previewUrl} alt={file.filename || file.label} className="max-h-[65vh] w-full rounded-2xl object-contain" />
                    ) : file.isPdf && file.previewUrl ? (
                        <iframe title={file.filename || file.label} src={file.previewUrl} className="h-[70vh] w-full rounded-2xl border-0 bg-white" />
                    ) : (
                        <div className="space-y-2 text-sm text-slate-600">
                            <p className="font-medium text-slate-900">{file.filename}</p>
                            <p>Preview is not available for this file type. You can open or download it instead.</p>
                        </div>
                    )}
                </div>
                <div className="grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                    <div>
                        <p className="font-medium text-slate-900">File name</p>
                        <p>{file.filename || 'Unknown file'}</p>
                    </div>
                    <div>
                        <p className="font-medium text-slate-900">Type</p>
                        <p>{file.mimeType || file.type || 'Document'}</p>
                    </div>
                    {file.uploadedAt && (
                        <div>
                            <p className="font-medium text-slate-900">Updated</p>
                            <p>{file.uploadedAt}</p>
                        </div>
                    )}
                </div>
            </div>
        </BaseModal>
    );
}
