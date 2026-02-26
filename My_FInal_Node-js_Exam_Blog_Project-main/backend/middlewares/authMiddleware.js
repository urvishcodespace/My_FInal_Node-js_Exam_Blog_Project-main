const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.authenticate = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        res.locals.user = null;
        return next();
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-password');
        if (!user) {
            res.locals.user = null;
            return next();
        }
        req.user = user;
        res.locals.user = user;
        next();
    } catch (error) {
        res.clearCookie('token');
        res.locals.user = null;
        next();
    }
};

exports.isLoggedIn = (req, res, next) => {
    if (!req.user) {
        return res.redirect('/auth/login');
    }
    next();
};

exports.authorize = (roles = []) => {
    return (req, res, next) => {
        if (!req.user || (roles.length && !roles.includes(req.user.role))) {
            return res.status(403).send('Unauthorized access');
        }
        next();
    };
};
