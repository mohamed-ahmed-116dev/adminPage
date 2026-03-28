import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true, required: true },
    role: { type: String, default: 'user' },
    image: String,
    emailVerified: { type: Date, default: null },
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
