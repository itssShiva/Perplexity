import { Server } from "socket.io";
import { getAllowedOrigins } from '../config/cors.js';


let io;
export function initSocket(httpServer) {
    io = new Server(httpServer, {
        cors: {
            origin: getAllowedOrigins(),
            credentials: true
        }
    })

    console.log("Socket.io server started")
    io.on("connection", (socket) => {
        console.log("user connected: " + socket.id)
    })
}

export function getIO() {
    if (!io) {
        throw new Error("Socket io not initialized")
    }
    return io;
}