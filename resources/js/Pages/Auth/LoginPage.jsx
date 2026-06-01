import { Head, Link, useForm } from '@inertiajs/react';
import PublicLayout from '../../Components/Layouts/PublicLayout';
import Button from '../../Components/UI/Button';
import Card from '../../Components/UI/Card';
import Checkbox from '../../Components/UI/Checkbox';
import Input from '../../Components/UI/Input';
import Badge from '../../Components/UI/Badge';

export default function LoginPage({ status, canResetPassword }) {
    const { data, setData, post, errors, processing } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (event) => {
        event.preventDefault();
        post(route('login'));
    };

    return (
        <PublicLayout>
            <Head title="Login" />
            <div className="section-shell grid min-h-[calc(100vh-10rem)] items-center gap-8 py-14 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="space-y-6">
                    <Badge tone="blue">One secure login for every role</Badge>
                    <h1 className="text-4xl font-semibold tracking-tight text-slate-950">Welcome back to WorkDitoPH</h1>
                    <p className="text-base text-slate-500">
                        Applicants, employers, admins, and training providers all use one central login. Your role-specific dashboard appears after sign-in.
                    </p>
                    <div className="grid gap-3 sm:grid-cols-3">
                        {['Applicant login', 'Employer login', 'Admin login'].map((item) => (
                            <div key={item} className="surface-muted px-4 py-3 text-sm font-medium text-slate-700">
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
                <Card className="mx-auto w-full max-w-xl p-8">
                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <h2 className="text-2xl font-semibold text-slate-900">Login</h2>
                            <p className="mt-2 text-sm text-slate-500">Use your registered email and password to continue.</p>
                        </div>
                        {status && <div className="rounded-2xl bg-success-50 px-4 py-3 text-sm text-success-700">{status}</div>}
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
                        <div className="flex items-center justify-between gap-3">
                            <Checkbox
                                label="Remember me"
                                checked={data.remember}
                                onChange={(event) => setData('remember', event.target.checked)}
                            />
                            {canResetPassword && (
                                <Link href={route('password.request')} className="text-sm font-medium text-primary-600">
                                    Forgot password?
                                </Link>
                            )}
                        </div>
                        <Button type="submit" loading={processing} className="w-full">
                            Login
                        </Button>
                        <p className="text-center text-sm text-slate-500">
                            Need an account?{' '}
                            <Link href={route('register')} className="font-medium text-primary-600">
                                Register
                            </Link>
                        </p>
                    </form>
                </Card>
            </div>
        </PublicLayout>
    );
}
