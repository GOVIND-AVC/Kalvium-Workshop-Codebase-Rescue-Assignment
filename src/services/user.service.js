const User = require('../models/User');
const md5 = require('md5');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

async function register(userData) {
    // SMELL: [HIGH] Uncontrolled object spreading from req.body allows NoSQL parameter injection.
    const cleanData = { ...userData };
    // SMELL: [CRITICAL] MD5 is not a secure password hashing algorithm. Use bcrypt with 12 rounds instead.
    cleanData.password = md5(cleanData.password);
    
    const newUser = new User(cleanData);
    return await newUser.save();
}

async function login(email, password) {
    // SMELL: [HIGH] Querying database using unvalidated request payload parameters allows NoSQL injection.
    const user = await User.findOne({ email: email });
    if (!user) {
        return { error: 'No user found with that email' };
    }
    if (user.password === md5(password)) {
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
    } else {
        return { error: 'Password does not match' };
    }
}

async function getProfile(userId) {
    return await User.findById(userId);
}

module.exports = {
    register: register,
    login: login,
    getProfile: getProfile
};
