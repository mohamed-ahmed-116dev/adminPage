// pages/api/admin/users/[id].js
import { mongooseConnect } from '@/lib/mongoose';
import { isAdminRequest } from '@/lib/auth';
import { Admin } from '@/models/User';
export default async function handler(req, res) {
    await isAdminRequest(req, res);
    await mongooseConnect();

    const { id } = req.query;

    if (req.method === 'PATCH') {
        const { role } = req.body;
        const updated = await Admin.findByIdAndUpdate(id, { role }, { new: true });
        return res.status(200).json(updated);
    } else {
        res.status(405).json({ error: 'Method not allowed' });
    }
}
