import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import generateTokenAndSetCookie from '../services/genToken.js';
import redis from '../config/cache.js';
import { sendMail } from '../services/mail.services.js';

// Register a new user
export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: 'Please provide username, email, and password'
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Password validation
        if (password.length < 6) {
            return res.status(400).json({
                message: 'Password must be at least 6 characters long'
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({
            $or: [
                { email: normalizedEmail },
                { username: username.trim() }
            ]
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'User with this email or username already exists'
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const newUser = await User.create({
            username: username.trim(),
            email: normalizedEmail,
            password: hashedPassword,
        });

        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1d' })

        const apiBase = (process.env.API_URL || `http://localhost:${process.env.PORT || 5000}`).replace(/\/+$/, '');

        // Send welcome email (doesn't block registration)
        try {
            await sendMail({
                to: normalizedEmail,
                subject: 'Welcome to Perplexity',
                html: `
                    <div style="font-family: Arial, sans-serif; line-height:1.6;">
                        <h2>Welcome to Perplexity 🚀</h2>
                        <p>Hi ${newUser.username},</p>
                        <p>Thank you for registering with Perplexity.</p>
                        <p>We're excited to have you onboard and look forward to helping you get started.</p>
                        <p>To verify your email click on the link below:</p>
                        <a href="${apiBase}/api/users/verify-email?token=${token}">Verify Email</a>
                        <p>Best Regards,</p>
                        <p><strong>Perplexity Team</strong></p>
                    </div>
                `
            });
        } catch (mailError) {
            console.error('Welcome email failed:', mailError.message);
        }

        return res.status(201).json({
            message: 'User registered successfully',
            user: {
                _id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                verified: newUser.verified,
            },
        });
    } catch (error) {
        console.error('Register Error:', error);

        return res.status(500).json({
            message: 'Server error',
            error: error.message,
        });
    }
};

// Login existing user
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Please provide email and password',
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // Find user
        const user = await User.findOne({
            email: normalizedEmail,
        });

        if (!user) {
            return res.status(404).json({
                message: 'User not found',
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid credentials',
            });
        }

        // Check if email is verified
        if (!user.verified) {
            return res.status(400).json({
                message: 'Your email is not verified. Please verify your email to login.',
            });
        }

        // Generate token & set cookie
        generateTokenAndSetCookie(user._id, res);

        return res.status(200).json({
            message: 'Logged in successfully',
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                verified: user.verified,
            },
        });
    } catch (error) {
        console.error('Login Error:', error);

        return res.status(500).json({
            message: 'Server error',
            error: error.message,
        });
    }
};

// Logout user & blacklist token
export const logout = async (req, res) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(400).json({
                message: 'No active session found',
            });
        }

        try {
            const decoded = jwt.decode(token);

            if (decoded?.exp) {
                const expirySeconds =
                    decoded.exp - Math.floor(Date.now() / 1000);

                if (expirySeconds > 0) {
                    await redis.set(
                        token,
                        'blacklisted',
                        'EX',
                        expirySeconds
                    );
                }
            }
        } catch (redisError) {
            console.error('Redis Blacklist Error:', redisError.message);
        }

        // Clear cookie
        res.clearCookie('token', {
            httpOnly: true,
            sameSite: process.env.COOKIE_SAMESITE || (process.env.NODE_ENV === 'production' ? 'none' : 'strict'),
            secure: process.env.NODE_ENV !== 'development',
        });

        return res.status(200).json({
            message: 'Logged out successfully',
        });
    } catch (error) {
        console.error('Logout Error:', error);

        return res.status(500).json({
            message: 'Server error',
            error: error.message,
        });
    }
};


export const verifyEmail = async (req, res) => {
    try {
        const token = req.query.token;

        const decode = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decode.id);

        if (!user) {
            return res.status(404).json({
                message: 'User not found',
            });
        }

        if (user.verified) {
            return res.send('<h1>Email already verified.</h1><p>You can login to your account.</p>');
        }

        user.verified = true;
        await user.save();

        return res.send(`<h1>Your Email Address has been verified.</h1><p>You can now login to your account.</p>`)
    }
    catch (error) {
        console.log(error.message);
        return res.status(401).json({
            message: 'Invalid token'
        })
    }
}

export const getMe = async (req, res) => {
    try {
        // Find user by ID and exclude the password field
        const user = await User.findById(req.userId).select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        return res.status(200).json({
            message: 'User found',
            user,
        });
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            message: 'Server error',
            error: error.message,
        });
    }
}