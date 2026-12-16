import { genearateResponse, generateTitle } from "../services/ai.service.js";
import Chat from "../models/chat.model.js";
import Message from "../models/message.model.js";

export const sendMessage = async (req, res) => {
    try {
        let { message } = req.body;
        let chatId = req.body.chat || req.body.chatId;
        if (!message) {
            return res.status(404).json({
                message: 'Please provide message'
            })
        }

        let title = null;
        if (!chatId) {
            title = await generateTitle(message);
            const chat = await Chat.create({
                user: req.userId,
                title: title
            })
            chatId = chat._id
        }

        const userMessage = await Message.create({
            chat: chatId,
            role: 'user',
            content: message
        })

        const messages = await Message.find({ chat: chatId }).sort({ createdAt: 1 });

        const genaiRes = await genearateResponse(messages);

        const aiMessage = await Message.create({
            chat: chatId,
            role: 'ai',
            content: genaiRes
        })


        return res.status(200).json({
            title,
            chatId,
            genaiRes
        })
    } catch (error) {
        console.error("sendMessage failed:", error)
        return res.status(500).json({
            message: error.message || "Error while generating response"
        })
    }
}

export const getChats = async (req, res) => {
    try {
        const userId = req.userId;
        const chats = await Chat.find({ user: userId });
        return res.status(200).json({
            chats
        })
    } catch (error) {
        return res.status(500).json({
            message: "Error while getting chats " + error.message
        })
    }

}

export const getMessages = async (req, res) => {
    try {

        const { chatId } = req.params;
        if (!chatId) {
            return res.status(404).json({
                message: 'Please provide chat id'
            })
        }
        const userId = req.userId;
        const chat = await Chat.findById(chatId)
        if (!chat) {
            return res.status(404).json({
                message: 'Chat not found'
            })
        }
        if (userId != chat.user) {
            return res.status(401).json({
                message: 'Unauthorized fetching Of Chats'
            })
        }
        const messages = await Message.find({ chat: chatId })
        return res.status(200).json({
            messages
        })
    } catch (error) {
        return res.status(500).json({
            message: "Error while getting messages " + error.message
        })
    }
}

export const deleteChats = async (req, res) => {
    try {
        const { chatId } = req.params;
        const userId = req.userId;
        const chat = await Chat.findById(chatId)
        if (!chat) {
            return res.status(404).json({
                message: 'Chat not found'
            })
        }
        if (userId != chat.user) {
            return res.status(401).json({
                message: 'Unauthorized fetching Of Chats'
            })
        }
        await Message.deleteMany({ chat: chatId })
        await Chat.findByIdAndDelete(chatId)
        return res.status(200).json({
            message: 'Chat deleted successfully'
        })
    } catch (error) {
        return res.status(500).json({
            message: "Error while deleting chats " + error.message
        })
    }
}