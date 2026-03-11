/**
 * AppError class for operational errors
 */
export class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

/**
 * Basic Error Middleware
 * Catches all errors and formats them, preventing raw stack traces in production.
 */
export const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    if (res.statusCode !== 200 && statusCode === 500) {
        statusCode = res.statusCode;
    }

    res.status(statusCode).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
};
