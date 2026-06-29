const { AppError } = require('../utils/errors.util');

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
