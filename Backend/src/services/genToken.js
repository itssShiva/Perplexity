import jwt from 'jsonwebtoken';

const generateTokenAndSetCookie = (userId, res) => {

    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });

    res.cookie('token', token, {
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
        httpOnly: true, // prevents XSS attacks
        // Frontend and backend are deployed on separate domains, so production
        // defaults to 'none' (requires secure, which is set below).
        sameSite: process.env.COOKIE_SAMESITE || (process.env.NODE_ENV === 'production' ? 'none' : 'strict'),
        secure: process.env.NODE_ENV !== 'development',
    });

    return token;
};

export default generateTokenAndSetCookie;
