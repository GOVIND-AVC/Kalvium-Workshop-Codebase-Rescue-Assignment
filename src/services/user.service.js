const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { NotFoundError, UnauthorizedError } = require('../utils/errors.util');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

async function register(userData) {
    const cleanData = { ...userData };
    cleanData.password = await bcrypt.hash(cleanData.password, 12);
    const newUser = new User(cleanData);
    return await newUser.save();
}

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

async function getProfile(userId) {
    return await User.findById(userId);
}

module.exports = {
    register: register,
    login: login,
    getProfile: getProfile
};
