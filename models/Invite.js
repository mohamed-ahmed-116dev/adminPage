import mongoose from 'mongoose';

const InviteSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
}, { timestamps: true });

export const Invite = mongoose.models.Invite || mongoose.model('Invite', InviteSchema);
