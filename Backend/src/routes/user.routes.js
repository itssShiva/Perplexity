import express from 'express';
import { register, login, logout, verifyEmail, getMe } from '../controllers/user.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', verifyToken, logout);
router.get('/verify-email', verifyEmail);
router.get('/get-me', verifyToken, getMe);
export default router;
