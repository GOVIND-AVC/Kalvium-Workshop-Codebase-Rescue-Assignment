var userService = require('../services/user.service');

function register(req, res) {
    userService.register(req.body)
        .then(function(user) {
            // SMELL: [MEDIUM] Using HTTP Status Code 200 instead of 201 Created for resource creation.
            res.json({
                success: true,
                message: 'Account created!',
                user: user
            });
        })
        .catch(function(err) {
            console.log('Error in register: ' + err);
            res.json({ success: false, error: 'Cannot register' });
        });
}

function login(req, res) {
    userService.login(req.body.email, req.body.password)
        .then(function(result) {
            if (result.error) {
                return res.json({ error: result.error });
            }
            res.json({
                msg: 'Login OK',
                token: result.token,
                data: result.user
            });
        })
        .catch(function(err) {
            console.log('Login crash: ' + err);
            res.json({ error: 'Server error' });
        });
}

function getProfile(req, res) {
    userService.getProfile(req.userId)
        .then(function(user) {
            res.json(user);
        // SMELL: [MEDIUM] Missing .catch rejection handler on asynchronous mongoose promise, leading to unhandled promise rejections.
        }); // missing catch
}

module.exports = {
    register: register,
    login: login,
    getProfile: getProfile
};
