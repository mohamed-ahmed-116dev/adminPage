// pages/api/admin/users/index.js
import { mongooseConnect } from '@/lib/mongoose';
import { isAdminRequest } from '@/lib/auth';
import { User } from '@/models/User'; // Assuming your NextAuth users are stored in 'User'

export default async function handler(req, res) {
    await isAdminRequest(req, res);
    await mongooseConnect();

    if (req.method === 'GET') {
        const users = await User.find({}, { name: 1, email: 1, role: 1 });
        res.status(200).json(users);
    } else {
        res.status(405).json({ error: 'Method not allowed' });
    }
}
