import Badge from './Badge';

export default function JobTypeBadge({ employmentType, workSetup }) {
    return (
        <div className="flex flex-wrap gap-2">
            <Badge tone="blue">{employmentType}</Badge>
            <Badge tone="slate">{workSetup}</Badge>
        </div>
    );
}
