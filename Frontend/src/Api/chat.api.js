import axios from "axios";

const chatApi = axios.create({
    baseURL: import.meta.env.VITE_BASE_CHAT_API_URL,
    withCredentials: true
});

export const sendMessage = async ({ message, chatId }) => {
    const res = await chatApi.post('/message', { message, chatId });
    return res.data;
}

export const getChats = async () => {
    const res = await chatApi.get('/getChats');
    return res.data;
}

export const getMessages = async (chatId) => {
    const res = await chatApi.get(`/getMessages/${chatId}`);
    return res.data;
}

export const deleteChats = async (chatId) => {
    const res = await chatApi.delete(`/deleteChats/${chatId}`);
    return res.data;
}
