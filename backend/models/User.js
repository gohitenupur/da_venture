import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String, // Store hashed passwords only
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin', 'auditor'], // RLS: different roles
        default: 'user'
    },
    kycStatus: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    }
}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);
export default User;
