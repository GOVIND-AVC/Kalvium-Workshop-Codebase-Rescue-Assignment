const { AppError } = require('../utils/errors.util');

/**
 * Centralized error handler middleware for Express.
 * @param {Error} err - Error object thrown
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {import('express').Response} Express JSON response with corresponding error details
 */
const errorHandler = (err, req, res, next) => {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            error: err.message
        });
    }

    console.error('Unhandled internal error:', err);
    return res.status(500).json({
        success: false,
        error: 'Internal Server Error'
    });
};

module.exports = errorHandler;
