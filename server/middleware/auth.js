const jwt = require('jsonwebtoken');
const config = require('../config');
const { findById } = require('../utils/fileDb');

/**
 * Verify JWT token middleware
 */
function authenticate(req, res, next) {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            error: 'Unauthorized',
            message: 'No token provided. Please login.'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        // Verify token
        const decoded = jwt.verify(token, config.JWT_SECRET);

        // Get user from database
        const user = findById('users.json', decoded.id);

        if (!user) {
            return res.status(401).json({
                error: 'Unauthorized',
                message: 'User not found'
            });
        }

        // Attach user to request
        req.user = {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
        };

        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                error: 'Unauthorized',
                message: 'Token expired. Please login again.'
            });
        }

        return res.status(401).json({
            error: 'Unauthorized',
            message: 'Invalid token'
        });
    }
}

/**
 * Check if user is admin
 */
function isAdmin(req, res, next) {
    if (!req.user) {
        return res.status(401).json({
            error: 'Unauthorized',
            message: 'Please login first'
        });
    }

    if (req.user.role !== 'admin') {
        return res.status(403).json({
            error: 'Forbidden',
            message: 'Admin access required'
        });
    }

    next();
}

/**
 * Optional authentication - doesn't fail if no token
 */
function optionalAuth(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        req.user = null;
        return next();
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, config.JWT_SECRET);
        const user = findById('users.json', decoded.id);

        if (user) {
            req.user = {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role
            };
        }
    } catch (error) {
        req.user = null;
    }

    next();
}

module.exports = {
    authenticate,
    isAdmin,
    optionalAuth
};
