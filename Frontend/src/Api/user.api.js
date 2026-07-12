import axios from "axios"


const userApi = axios.create({
    baseURL: import.meta.env.VITE_BASE_USER_API_URL,
    withCredentials: true
});

export const register = async ({ username, email, password }) => {
    const res = await userApi.post('/register', { username, email, password });
    return res.data;
}

export const login = async ({ email, password }) => {
    const res = await userApi.post('/login', { email, password });
    return res.data;
}

export const logout = async () => {
    const res = await userApi.post('/logout');
    return res.data;
}

export const getMe = async () => {
    const res = await userApi.get('/get-me');
    return res.data;
}