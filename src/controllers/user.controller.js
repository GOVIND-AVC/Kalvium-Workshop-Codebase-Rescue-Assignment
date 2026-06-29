const userService = require('../services/user.service');

async function register(req, res) {
    try {
        const user = await userService.register(req.body);
        // SMELL: [MEDIUM] Using HTTP Status Code 200 instead of 201 Created for resource creation.
        res.json({
            success: true,
            message: 'Account created!',
            user: user
        });
    } catch (err) {
        console.log('Error in register: ' + err);
        res.json({ success: false, error: 'Cannot register' });
    }
}

async function login(req, res) {
    try {
        const result = await userService.login(req.body.email, req.body.password);
        if (result.error) {
            return res.json({ error: result.error });
        }
        res.json({
            msg: 'Login OK',
            token: result.token,
            data: result.user
        });
    } catch (err) {
        console.log('Login crash: ' + err);
        res.json({ error: 'Server error' });
    }
}

async function getProfile(req, res) {
    try {
        const user = await userService.getProfile(req.userId);
        res.json(user);
    } catch (err) {
        // SMELL: [MEDIUM] Missing .catch rejection handler on asynchronous mongoose promise, leading to unhandled promise rejections.
        res.json({ error: 'Server error' });
    }
}

module.exports = {
    register,
    login,
    getProfile
};
