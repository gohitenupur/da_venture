import express from 'express';
import { login } from '../controllers/authController.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();

// Strict rate limit for login attempts to prevent brute-force
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each IP to 5 login requests per `window`
    message: { success: false, message: 'Too many login attempts, please try again after 15 minutes' }
});

router.post('/login', loginLimiter, login);

export default router;
