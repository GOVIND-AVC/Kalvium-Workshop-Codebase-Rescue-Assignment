const userService = require('../services/user.service');

/**
 * Handles user registration request and sends back created user details.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
async function register(req, res, next) {
    try {
        const user = await userService.register(req.body);
        res.status(201).json({
            success: true,
            message: 'Account created!',
            user: user
        });
    } catch (err) {
        next(err);
    }
}

/**
 * Handles user authentication request and returns signed JWT credentials.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
async function login(req, res, next) {
    try {
        const result = await userService.login(req.body.email, req.body.password);
        res.json({
            msg: 'Login OK',
            token: result.token,
            data: result.user
        });
    } catch (err) {
        next(err);
    }
}

/**
 * Handles profile retrieval request for the authenticated user.
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} next - Express next middleware function
 * @returns {Promise<void>}
 */
async function getProfile(req, res, next) {
    try {
        const user = await userService.getProfile(req.userId);
        res.json(user);
    } catch (err) {
        next(err);
    }
}

module.exports = {
    register,
    login,
    getProfile
};
