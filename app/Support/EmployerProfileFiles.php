<?php

namespace App\Support;

use App\Models\EmployerProfile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class EmployerProfileFiles
{
    /**
     * @return array<string, array<string, mixed>|null>
     */
    public static function data(?EmployerProfile $profile): array
    {
        return [
            'company_logo' => self::fileData($profile, 'company_logo'),
            'business_permit_file' => self::fileData($profile, 'business_permit_file'),
        ];
    }

    /**
     * @return array<string, mixed>|null
     */
    public static function fileData(?EmployerProfile $profile, string $field): ?array
    {
        if (! $profile || ! in_array($field, self::allowedFields(), true)) {
            return null;
        }

        $path = $profile->{$field};
        if (! $path || ! Storage::disk('public')->exists($path)) {
            return null;
        }

        $filename = basename($path);
        $extension = Str::lower(pathinfo($filename, PATHINFO_EXTENSION));
        $mimeType = Storage::disk('public')->mimeType($path) ?: 'application/octet-stream';
        $isImage = Str::startsWith($mimeType, 'image/');
        $isPdf = $mimeType === 'application/pdf' || $extension === 'pdf';

        return [
            'field' => $field,
            'path' => $path,
            'url' => route('employer.profile.files.preview', ['field' => $field]),
            'previewUrl' => route('employer.profile.files.preview', ['field' => $field]),
            'downloadUrl' => route('employer.profile.files.download', ['field' => $field]),
            'filename' => $filename,
            'extension' => $extension,
            'mimeType' => $mimeType,
            'type' => $isImage ? 'image' : ($isPdf ? 'pdf' : 'document'),
            'isImage' => $isImage,
            'isPdf' => $isPdf,
            'uploadedAt' => $profile->updated_at?->format('M d, Y h:i A'),
        ];
    }

    /**
     * @return array<int, string>
     */
    public static function allowedFields(): array
    {
        return ['company_logo', 'business_permit_file'];
    }
}
