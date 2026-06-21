import jwt from 'jsonwebtoken';
import redis from '../config/cache.js';

export const verifyToken = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({ message: 'Access denied. No token provided.' });
        }

        // Check if token is blacklisted in Redis
        const isBlacklisted = await redis.get(token);
        if (isBlacklisted) {
            return res.status(401).json({ message: 'Session expired or invalidated. Please login again.' });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id; // Contains id from the payload

        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Token expired. Please login again.' });
        }
        res.status(400).json({ message: 'Invalid token.' });
    }
};
