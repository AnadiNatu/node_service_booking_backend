const JwtUtils = require('../utils/jwt');
const User = require('../models/User');

const authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.header('Authorization');

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Access denied. No token provided.' });
        }

        const token = authHeader.substring(7);

        const decoded = JwtUtils.extractAllClaims(token);

        if (!decoded) {
            return res.status(401).json({ message: 'Invalid token.' });
        }

        // Find user by ID from token
        const user = await User.findById(decoded.id).select('-password');
        
        if (!user) {
            return res.status(401).json({ message: 'User not found.' });
        }

        const isValid = await JwtUtils.isTokenValid(token, user);
        if (!isValid) {
            return res.status(401).json({ message: 'Token is not valid.' });
        }

        req.user = {
            id: user._id,
            username: user.username,
            name: user.name,
            userRoles: user.userRoles,
            age: user.age
        };

        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        return res.status(401).json({ message: 'Token verification failed' });
    }
};

const optionalAuth = async (req, res, next) => {
    try {
        const authHeader = req.header('Authorization');

        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.substring(7);
            
            try {
                const decoded = JwtUtils.extractAllClaims(token);

                if (decoded) {
                    const user = await User.findById(decoded.id).select('-password');
                    if (user && await JwtUtils.isTokenValid(token, user)) {
                        req.user = {
                            id: user._id,
                            username: user.username,
                            name: user.name,
                            userRoles: user.userRoles,
                            age: user.age
                        };
                    }
                }
            } catch (error) {
                // If token is invalid, just continue without setting user
            }
        }
        next();
    } catch (error) {
        next();
    }
};

module.exports = {
    authenticateToken,
    optionalAuth
};