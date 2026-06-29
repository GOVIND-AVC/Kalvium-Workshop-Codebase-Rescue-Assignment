var User = require('../models/User');
var md5 = require('md5');
var jwt = require('jsonwebtoken');

var JWT_SECRET = process.env.JWT_SECRET || 'secret123';

function register(userData) {
    // SMELL: [HIGH] Uncontrolled object spreading from req.body allows NoSQL parameter injection.
    var cleanData = { ...userData };
    // SMELL: [CRITICAL] MD5 is not a secure password hashing algorithm. Use bcrypt with 12 rounds instead.
    cleanData.password = md5(cleanData.password);
    
    var newUser = new User(cleanData);
    return newUser.save();
}

function login(email, password) {
    // SMELL: [HIGH] Querying database using unvalidated request payload parameters allows NoSQL injection.
    return User.findOne({ email: email })
        .then(function(user) {
            if (!user) {
                return { error: 'No user found with that email' };
            }
            if (user.password === md5(password)) {
                var token = jwt.sign(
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
        });
}

function getProfile(userId) {
    return User.findById(userId);
}

module.exports = {
    register: register,
    login: login,
    getProfile: getProfile
};
