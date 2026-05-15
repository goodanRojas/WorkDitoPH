import { router } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '../../Components/Layouts/AdminLayout';
import PageHeader from '../../Components/UI/PageHeader';
import Input from '../../Components/UI/Input';
import Select from '../../Components/UI/Select';
import Card from '../../Components/UI/Card';
import Button from '../../Components/UI/Button';
import RoleBadge from '../../Components/UI/RoleBadge';
import StatusBadge from '../../Components/UI/StatusBadge';
import Pagination from '../../Components/UI/Pagination';
import BaseModal from '../../Components/Modals/BaseModal';

export default function AdminUsers({ users, filters = {} }) {
    const [selectedUser, setSelectedUser] = useState(null);
    const [processingId, setProcessingId] = useState(null);
    const [search, setSearch] = useState(filters.search || '');

    const runSearch = (nextFilters = {}) => {
        router.get('/admin/users', {
            ...filters,
            ...nextFilters,
        }, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const updateStatus = (userId, status) => {
        setProcessingId(`${userId}:${status}`);
        router.patch(`/admin/users/${userId}/status`, { status }, {
            preserveScroll: true,
            onFinish: () => setProcessingId(null),
        });
    };

    const submitSearch = (event) => {
        event.preventDefault();
        runSearch({ search, page: 1 });
    };

    const resetSearch = () => {
        setSearch('');
        runSearch({ search: '', page: 1 });
    };

    return (
        <AdminLayout current="Users" title="User Management" subtitle="Search, filter, and review platform users">
            <PageHeader title="Users" description="Filter by role, status, and quickly review account health." />
            <form className="grid gap-4 md:grid-cols-[1.4fr_1fr_1fr_auto]" onSubmit={submitSearch}>
                <Input
                    placeholder="Search users by name, email, role, or status..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
                <Select
                    value={filters.role || ''}
                    onChange={(event) => runSearch({ role: event.target.value, page: 1 })}
                >
                    <option value="">All roles</option>
                    <option value="applicant">Applicant</option>
                    <option value="employer">Employer</option>
                    <option value="admin">Admin</option>
                    <option value="training_provider">Training Provider</option>
                </Select>
                <Select
                    value={filters.status || ''}
                    onChange={(event) => runSearch({ status: event.target.value, page: 1 })}
                >
                    <option value="">All statuses</option>
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="inactive">Inactive</option>
                    <option value="suspended">Suspended</option>
                </Select>
                <div className="flex gap-2">
                    <Button type="submit" size="sm">Search</Button>
                    <Button type="button" variant="secondary" size="sm" onClick={resetSearch} disabled={!search && !filters.role && !filters.status}>
                        Clear
                    </Button>
                </div>
            </form>
            <Card className="overflow-hidden p-0">
                {users.data.map((user) => (
                    <div key={user.id} className="grid grid-cols-1 gap-4 border-b border-slate-100 px-6 py-5 last:border-b-0 lg:grid-cols-[1.2fr_0.8fr_0.7fr_1fr]">
                        <div>
                            <p className="font-semibold text-slate-900">{user.name}</p>
                            <p className="text-sm text-slate-500">Joined {user.joined}</p>
                        </div>
                        <RoleBadge role={user.role} />
                        <StatusBadge status={user.status} />
                        <div className="flex flex-wrap gap-2">
                            <Button variant="secondary" size="sm" onClick={() => setSelectedUser(user)}>View</Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => updateStatus(user.id, 'suspended')}
                                loading={processingId === `${user.id}:suspended`}
                                disabled={user.statusRaw === 'suspended'}
                            >
                                Suspend
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => updateStatus(user.id, 'active')}
                                loading={processingId === `${user.id}:active`}
                                disabled={user.statusRaw === 'active'}
                            >
                                Activate
                            </Button>
                        </div>
                    </div>
                ))}
            </Card>
            <Pagination paginator={users} />
            <BaseModal open={Boolean(selectedUser)} onClose={() => setSelectedUser(null)} title={selectedUser?.name || 'User Details'}>
                {selectedUser && (
                    <div className="space-y-3 text-sm text-slate-600">
                        <p><span className="font-semibold text-slate-900">Email:</span> {selectedUser.email}</p>
                        <p><span className="font-semibold text-slate-900">Role:</span> {selectedUser.role}</p>
                        <p><span className="font-semibold text-slate-900">Status:</span> {selectedUser.status}</p>
                        <p><span className="font-semibold text-slate-900">Phone:</span> {selectedUser.phone || 'Not provided'}</p>
                        <p><span className="font-semibold text-slate-900">Address:</span> {selectedUser.address || 'Not provided'}</p>
                        <p><span className="font-semibold text-slate-900">Joined:</span> {selectedUser.joined}</p>
                    </div>
                )}
            </BaseModal>
        </AdminLayout>
    );
}
