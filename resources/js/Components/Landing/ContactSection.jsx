import { useState } from 'react';
import { Facebook, Mail, MapPin } from 'lucide-react';
import Card from '../UI/Card';
import Input from '../UI/Input';
import Textarea from '../UI/Textarea';
import Button from '../UI/Button';
import SectionHeader from '../UI/SectionHeader';
import SectionReveal from './SectionReveal';

export default function ContactSection() {
    const [form, setForm] = useState({
        fullName: '',
        email: '',
        subject: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const update = (field, value) => {
        setForm((current) => ({ ...current, [field]: value }));
    };

    const submit = (event) => {
        event.preventDefault();
        setSubmitted(true);
        setForm({
            fullName: '',
            email: '',
            subject: '',
            message: '',
        });
    };

    return (
        <SectionReveal id="contact" className="section-shell py-12">
            <SectionHeader
                eyebrow="Contact Us"
                title="Partner with WorkDitoPH for local hiring initiatives"
                description="Partner with us for job fairs, training programs, employer onboarding, and local hiring initiatives."
            />
            <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <Card className="space-y-5 p-6">
                    <div className="flex items-start gap-4">
                        <MapPin className="mt-1 h-5 w-5 text-primary-600" />
                        <div>
                            <p className="font-semibold text-slate-900">Location</p>
                            <p className="mt-1 text-sm text-slate-500">Southern Leyte, Philippines</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Mail className="mt-1 h-5 w-5 text-primary-600" />
                        <div>
                            <p className="font-semibold text-slate-900">Email</p>
                            <p className="mt-1 text-sm text-slate-500">support@workditoph.com</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Facebook className="mt-1 h-5 w-5 text-primary-600" />
                        <div>
                            <p className="font-semibold text-slate-900">Social</p>
                            <p className="mt-1 text-sm text-slate-500">Facebook page placeholder for community updates and announcements.</p>
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <form className="space-y-4" onSubmit={submit}>
                        <div className="grid gap-4 md:grid-cols-2">
                            <Input placeholder="Full Name" value={form.fullName} onChange={(event) => update('fullName', event.target.value)} />
                            <Input type="email" placeholder="Email" value={form.email} onChange={(event) => update('email', event.target.value)} />
                        </div>
                        <Input placeholder="Subject" value={form.subject} onChange={(event) => update('subject', event.target.value)} />
                        <Textarea placeholder="Message" rows={6} value={form.message} onChange={(event) => update('message', event.target.value)} />
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-sm text-slate-500">
                                {submitted ? 'Thanks for your message. This contact form is ready for backend connection later.' : 'This form is currently frontend-only and ready for a future backend endpoint.'}
                            </p>
                            <Button type="submit">Send Message</Button>
                        </div>
                    </form>
                </Card>
            </div>
        </SectionReveal>
    );
}
