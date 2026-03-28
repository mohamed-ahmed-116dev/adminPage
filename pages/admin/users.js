import Layout from '@/components/Layout';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import InviteUserForm from '@/components/InviteUserForm';

export default function AdminUsersPage() {
    const { data: session } = useSession();
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios.get('/api/users').then(res => setUsers(res.data));
    }, []);

    if (!session || (session.user.role !== 'admin' && session.user.role !== 'superadmin')) {
        return <Layout><p>Access denied</p></Layout>;
    }

    const promote = (userId) => {
        axios.patch(`/api/users/${userId}`, { role: 'admin' })
            .then(() => {
                setUsers(users.map(u => u._id === userId ? { ...u, role: 'admin' } : u));
            });
    };

    return (
        <Layout>
            <h1 className="text-2xl font-bold mb-6">Manage Users</h1>

            {session.user.role === 'superadmin' && (
                <div className="mb-10">
                    <InviteUserForm onSuccess={() => axios.get('/api/users').then(res => setUsers(res.data))} />
                </div>
            )}

            <table className="basic mt-4 w-full text-left">
                <thead>
                    <tr>
                        <th>Name</th><th>Email</th><th>Role</th><th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user._id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                            <td>
                                {user.role !== 'admin' && user.role !== 'superadmin' && (
                                    <button
                                        onClick={() => promote(user._id)}
                                        className="bg-blue-500 text-white px-2 py-1 rounded"
                                    >
                                        Promote to Admin
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </Layout>
    );
}
