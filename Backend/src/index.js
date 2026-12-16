import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer } from 'http';
import connectDB from './config/database.js';
import './config/cache.js';
import userRoutes from './routes/user.routes.js';
import cors from "cors"
import morgan from "morgan"
import { initSocket } from './Sockets/server.socket.js';
import { genearateResponse } from './services/ai.service.js';
import chatRouter from './routes/chat.routes.js';
import { getAllowedOrigins } from './config/cors.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars
dotenv.config({ path: path.join(__dirname, '.env') });

// Connect to database
connectDB();

const app = express();



const allowedOrigins = getAllowedOrigins();

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        callback(null, false);
    },
    credentials: true,
}))
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"))

// Routes
app.use('/api/users', userRoutes);
app.use('/api/chat', chatRouter);

app.get('/', (req, res) => {
    res.send('API is running...');
});

const httpServer = createServer(app);
initSocket(httpServer);

const PORT = process.env.PORT || 5000;

// On Vercel the exported server is managed by the platform (including WebSockets),
// so we only listen ourselves when running locally.
if (!process.env.VERCEL) {
    httpServer.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

export default httpServer;
