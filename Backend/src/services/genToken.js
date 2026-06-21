import jwt from 'jsonwebtoken';

const generateTokenAndSetCookie = (userId, res) => {

    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });

    res.cookie('token', token, {
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
        httpOnly: true, // prevents XSS attacks
        sameSite: 'strict', // prevents CSRF attacks
        secure: process.env.NODE_ENV !== 'development',
    });

    return token;
};

export default generateTokenAndSetCookie;
