import { useState } from "react";
import { useDispatch } from "react-redux";
import { initializeSocketConnection } from "../services/chat.socket";
import { getChats, getMessages, sendMessage, deleteChats } from "../../Api/chat.api";
import { setChats, setMessages, removeChat } from "../../Slices/chat.slice";

export const useChat = () => {
    const dispatch = useDispatch();
    const [isLoadingChats, setIsLoadingChats] = useState(false);
    const [isLoadingMessages, setIsLoadingMessages] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState(null);

    const handleSendMessage = async ({ message, chatId }) => {
        setIsSending(true);
        setError(null);
        try {
            const data = await sendMessage({ message, chatId });
            return data;
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            throw err;
        } finally {
            setIsSending(false);
        }
    };

    const handleGetChats = async () => {
        setIsLoadingChats(true);
        setError(null);
        try {
            const data = await getChats();
            dispatch(setChats(data.chats || []));
            return data;
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            throw err;
        } finally {
            setIsLoadingChats(false);
        }
    };

    const handleGetMessages = async (chatId) => {
        setIsLoadingMessages(true);
        setError(null);
        try {
            const data = await getMessages(chatId);
            dispatch(setMessages(data.messages || []));
            return data;
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            throw err;
        } finally {
            setIsLoadingMessages(false);
        }
    };

    const handleDeleteChats = async (chatId) => {
        setIsDeleting(true);
        setError(null);
        try {
            const data = await deleteChats(chatId);
            dispatch(removeChat(chatId));
            return data;
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            throw err;
        } finally {
            setIsDeleting(false);
        }
    };

    return {
        initializeSocketConnection,
        sendMessage: handleSendMessage,
        getChats: handleGetChats,
        getMessages: handleGetMessages,
        deleteChats: handleDeleteChats,
        isLoadingChats,
        isLoadingMessages,
        isSending,
        isDeleting,
        error
    };
};