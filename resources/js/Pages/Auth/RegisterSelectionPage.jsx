import { Head, Link, useForm } from '@inertiajs/react';
import { Building2, GraduationCap, UserRound } from 'lucide-react';
import PublicLayout from '../../Components/Layouts/PublicLayout';
import Card from '../../Components/UI/Card';
import Button from '../../Components/UI/Button';
import Input from '../../Components/UI/Input';
import { cn } from '../../utils/cn';

const options = [
    {
        title: 'Applicant',
        value: 'applicant',
        description: 'Create a profile, discover job matches, and apply to local opportunities.',
        icon: UserRound,
    },
    {
        title: 'Employer',
        value: 'employer',
        description: 'Post jobs, review applicants, and grow your hiring presence with verified company tools.',
        icon: Building2,
    },
    {
        title: 'Training Provider',
        value: 'training_provider',
        description: 'List programs, support certification records, and connect learners to jobs.',
        icon: GraduationCap,
    },
];

export default function RegisterSelectionPage() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        role: 'applicant',
        password: '',
        password_confirmation: '',
    });

    const submit = (event) => {
        event.preventDefault();
        post(route('register'));
    };

    return (
        <PublicLayout>
            <Head title="Register" />
            <div className="section-shell space-y-8 py-16">
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="text-4xl font-semibold tracking-tight text-slate-950">Choose the type of account you want to create</h1>
                    <p className="mt-4 text-base text-slate-500">
                        Start with the account that best matches how you plan to use WorkDitoPH. Detailed registration forms can be connected next.
                    </p>
                </div>
                <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                    <div className="grid gap-6 lg:grid-cols-3">
                        {options.map((option) => (
                            <button
                                key={option.title}
                                type="button"
                                onClick={() => setData('role', option.value)}
                                className="text-left"
                            >
                                <Card
                                    className={cn(
                                        'space-y-5 p-7 transition',
                                        data.role === option.value && 'border-primary-300 ring-2 ring-primary-200',
                                    )}
                                    hover
                                >
                                    <div className="inline-flex rounded-2xl bg-primary-100 p-3 text-primary-700">
                                        <option.icon className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-semibold text-slate-900">{option.title}</h2>
                                        <p className="mt-3 text-sm text-slate-500">{option.description}</p>
                                    </div>
                                    <div className="text-sm font-medium text-primary-600">
                                        {data.role === option.value ? 'Selected' : `Continue as ${option.title}`}
                                    </div>
                                </Card>
                            </button>
                        ))}
                    </div>
                    <Card className="space-y-5 p-8">
                        <div>
                            <h2 className="text-2xl font-semibold text-slate-900">Create account</h2>
                            <p className="mt-2 text-sm text-slate-500">
                                You are registering as{' '}
                                <span className="font-semibold text-slate-800">
                                    {options.find((option) => option.value === data.role)?.title}
                                </span>.
                            </p>
                        </div>
                        <label className="space-y-2">
                            <span className="text-sm font-medium text-slate-700">Full name</span>
                            <Input value={data.name} onChange={(event) => setData('name', event.target.value)} />
                            {errors.name && <p className="text-sm text-rose-600">{errors.name}</p>}
                        </label>
                        <label className="space-y-2">
                            <span className="text-sm font-medium text-slate-700">Email</span>
                            <Input type="email" value={data.email} onChange={(event) => setData('email', event.target.value)} />
                            {errors.email && <p className="text-sm text-rose-600">{errors.email}</p>}
                        </label>
                        <label className="space-y-2">
                            <span className="text-sm font-medium text-slate-700">Password</span>
                            <Input type="password" value={data.password} onChange={(event) => setData('password', event.target.value)} />
                            {errors.password && <p className="text-sm text-rose-600">{errors.password}</p>}
                        </label>
                        <label className="space-y-2">
                            <span className="text-sm font-medium text-slate-700">Confirm password</span>
                            <Input
                                type="password"
                                value={data.password_confirmation}
                                onChange={(event) => setData('password_confirmation', event.target.value)}
                            />
                        </label>
                        <Button type="submit" loading={processing} className="w-full">
                            Create Account
                        </Button>
                        <p className="text-center text-sm text-slate-500">
                            Already have an account?{' '}
                            <Link href={route('login')} className="font-medium text-primary-600">
                                Login
                            </Link>
                        </p>
                    </Card>
                </form>
            </div>
        </PublicLayout>
    );
}
