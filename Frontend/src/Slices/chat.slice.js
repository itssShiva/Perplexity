import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
    name: "chat",
    initialState: {
        chats: [],
        messages: [],
        loading: true,
        error: null
    },
    reducers: {
        setChats: (state, action) => {
            state.chats = action.payload
        },
        setMessages: (state, action) => {
            state.messages = action.payload
        },
        removeChat: (state, action) => {
            state.chats = state.chats.filter(chat => chat._id !== action.payload)
        },
        setLoading: (state, action) => {
            state.loading = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        },
        resetChat: (state) => {
            state.chats = [];
            state.messages = [];
            state.error = null;
        }
    }
})

export const { setChats, setMessages, setLoading, setError, removeChat, resetChat } = chatSlice.actions
export default chatSlice.reducer
