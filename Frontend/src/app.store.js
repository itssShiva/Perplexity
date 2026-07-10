import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./Slices/user.slice.js";
import chatReducer from "./Slices/chat.slice.js"

const store = configureStore({
    reducer: {
        user: userReducer,
        chat: chatReducer,
    }
})
export default store