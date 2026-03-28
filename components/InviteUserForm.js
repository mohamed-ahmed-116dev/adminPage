import { useState } from 'react';
import axios from 'axios';

export default function InviteUserForm({ onSuccess }) {
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('user');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            const res = await axios.post('/api/users/invite', { email, role });
            if (res.data.success) {
                setMessage({ type: 'success', text: 'Invitation sent!' });
                setEmail('');
                setRole('user');
                onSuccess?.();
            }
        } catch (err) {
            setMessage({
                type: 'error',
                text: err.response?.data?.error || 'Failed to invite',
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 bg-white shadow rounded space-y-4 max-w-md">
            <h2 className="text-lg font-bold">Invite User</h2>

            <div>
                <label>Email</label>
                <input
                    type="email"
                    required
                    className="w-full border rounded px-2 py-1"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div>
                <label>Role</label>
                <select
                    className="w-full border rounded px-2 py-1"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
                {loading ? 'Sending...' : 'Send Invite'}
            </button>

            {message && (
                <p className={message.type === 'error' ? 'text-red-500' : 'text-green-500'}>
                    {message.text}
                </p>
            )}
        </form>
    );
}
