import PublicLayout from '../../Components/Layouts/PublicLayout';
import Card from '../../Components/UI/Card';
import PageHeader from '../../Components/UI/PageHeader';

export default function TrainingProviderProfile() {
    return (
        <PublicLayout>
            <div className="section-shell py-10">
                <PageHeader
                    title="Training Provider Profile Setup"
                    description="This placeholder route is connected for profile-completion redirects. The full provider profile form will be wired in Phase 5."
                />
                <Card className="mt-6 p-6">
                    <p className="text-sm text-slate-500">
                        Add provider details, verification information, and contact data here next.
                    </p>
                </Card>
            </div>
        </PublicLayout>
    );
}
