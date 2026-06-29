const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { NotFoundError, UnauthorizedError } = require('../utils/errors.util');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

/**
 * Registers a new user into the database and hashes their password.
 * @param {Object} userData - Incoming payload parameters for user registration
 * @param {string} userData.name - User full name
 * @param {string} userData.email - User email address
 * @param {string} userData.password - User password details
 * @param {string} [userData.role] - User role defaults to 'user'
 * @returns {Promise<Object>} The saved User instance object
 */
async function register(userData) {
    const cleanData = { ...userData };
    cleanData.password = await bcrypt.hash(cleanData.password, 12);
    const newUser = new User(cleanData);
    return await newUser.save();
}

/**
 * Authenticates a user and returns a signed JWT.
 * @param {string} email - User's email address
 * @param {string} password - Plaintext password to verify
 * @returns {Promise<{token: string, user: {name: string, email: string, role: string}}>} Authenticated user and JWT
 * @throws {NotFoundError} If no user exists with the given email
 * @throws {UnauthorizedError} If the password does not match
 */
async function login(email, password) {
    const user = await User.findOne({ email: email });
    if (!user) {
        throw new NotFoundError('No user found with that email');
    }
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
        throw new UnauthorizedError('Invalid credentials');
    }
    const token = jwt.sign(
        { id: user._id, role: user.role },
        JWT_SECRET,
        { expiresIn: '12h' }
    );
    return {
        token: token,
        user: {
            name: user.name,
            email: user.email,
            role: user.role
        }
    };
}

/**
 * Fetches user profile matching a specific identifier.
 * @param {string} userId - User unique id matching MongoDB ObjectId schema
 * @returns {Promise<Object|null>} User matching id if any exists
 */
async function getProfile(userId) {
    return await User.findById(userId);
}

module.exports = {
    register: register,
    login: login,
    getProfile: getProfile
};
