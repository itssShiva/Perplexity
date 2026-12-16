import axios from "axios";
import { API_BASE_URL } from "./base";

const chatApi = axios.create({
    baseURL: `${API_BASE_URL}/api/chat`,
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
