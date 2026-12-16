import { io } from 'socket.io-client'
import { API_BASE_URL } from '../../Api/base'


export const initializeSocketConnection = () => {
    const socket = io(API_BASE_URL, {
        withCredentials: true,
        // Vercel Functions only support the WebSocket transport for Socket.IO,
        // so long-polling is disabled in production builds.
        ...(import.meta.env.PROD ? { transports: ['websocket'] } : {}),
    })


    socket.on("connect", () => {
        console.log("user Connected " + socket.id)
    })


}
