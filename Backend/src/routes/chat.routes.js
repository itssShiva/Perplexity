import express from 'express'
import { deleteChats, getChats, getMessages, sendMessage } from '../controllers/chat.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const chatRouter = express.Router();

chatRouter.post('/message', verifyToken, sendMessage)
chatRouter.get('/getChats', verifyToken, getChats);
chatRouter.get('/getMessages/:chatId', verifyToken, getMessages)
chatRouter.delete('/deleteChats/:chatId', verifyToken, deleteChats)

export default chatRouter