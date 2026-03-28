import { mongooseConnect } from '@/lib/mongoose';
import { Invite } from '@/models/Invite';
import { isAdminRequest } from '@/lib/auth';

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    await isAdminRequest(req, res);
    await mongooseConnect();

    const { email, role } = req.body;

    if (!email || !['user', 'admin'].includes(role)) {
        return res.status(400).json({ error: 'Invalid email or role' });
    }

    // ✅ Don't insert into User model — only Invite
    const existingInvite = await Invite.findOne({ email });
    if (existingInvite) {
        return res.status(409).json({ error: 'User already invited' });
    }

    await Invite.create({ email, role });

    return res.status(201).json({ success: true });
}
