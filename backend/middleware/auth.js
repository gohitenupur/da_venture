import jwt from 'jsonwebtoken';

/**
 * Middleware to simulate Row Level Security (RLS) & Role-Based Access Control (RBAC).
 * Enforces that a user must be authenticated, and optionally checks for specific roles.
 */
export const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];

            if (!process.env.JWT_SECRET) {
                throw new Error('Server misconfiguration: JWT_SECRET missing.');
            }
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach mock user session to request (In real app, fetch from DB)
            req.user = {
                id: decoded.id,
                role: decoded.role || 'user',
            };

            next();
        } catch (error) {
            res.status(401);
            next(new Error('Not authorized, token failed'));
        }
    } else {
        res.status(401);
        next(new Error('Not authorized, no token'));
    }
};

/**
 * Middleware to restrict access based on user role (e.g., 'admin', 'hr', 'manager').
 */
export const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            res.status(403);
            return next(new Error(`User role '${req.user?.role}' is not authorized to access this route.`));
        }
        next();
    };
};
