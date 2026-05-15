import { GraduationCap } from 'lucide-react';
import PublicLayout from '../../Components/Layouts/PublicLayout';
import Card from '../../Components/UI/Card';
import Button from '../../Components/UI/Button';

export default function TrainingProviderDashboard({ providerProfile, trainingPrograms = [], certificationRequests = [] }) {
    return (
        <PublicLayout>
            <div className="section-shell py-16">
                <Card className="mx-auto max-w-3xl p-8 text-center">
                    <div className="mx-auto inline-flex rounded-2xl bg-amber-100 p-3 text-amber-700">
                        <GraduationCap className="h-6 w-6" />
                    </div>
                    <h1 className="mt-5 text-3xl font-semibold text-slate-900">{providerProfile?.providerName || 'Training Provider Dashboard'}</h1>
                    <p className="mt-3 text-sm text-slate-500">
                        {trainingPrograms.length} training programs and {certificationRequests.length} certification requests are currently connected for development data.
                    </p>
                    <Button className="mt-6">View training programs</Button>
                </Card>
            </div>
        </PublicLayout>
    );
}
