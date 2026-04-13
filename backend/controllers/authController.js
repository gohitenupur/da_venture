import jwt from 'jsonwebtoken';
import { AppError } from '../middleware/errorHandler.js';

// @desc    Admin Login
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return next(new AppError('Please provide email and password', 400));
        }

        // Compare with Environment variables
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!adminEmail || !adminPassword) {
            return next(new AppError('Server configuration error: Admin credentials not set.', 500));
        }

        if (email !== adminEmail || password !== adminPassword) {
            return next(new AppError('Invalid email or password', 401));
        }

        if (!process.env.JWT_SECRET) {
            return next(new AppError('Server configuration error: JWT_SECRET not set.', 500));
        }

        // Generate Token
        const token = jwt.sign(
            { id: 'admin-user', role: 'admin' },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

        res.status(200).json({
            success: true,
            token
        });
    } catch (error) {
        next(error);
    }
};
