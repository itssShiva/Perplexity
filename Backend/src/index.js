import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/database.js';
import './config/cache.js';
import userRoutes from './routes/user.routes.js';
import cors from "cors"
import morgan from "morgan"
import { initSocket } from './Sockets/server.socket.js';
import { genearateResponse } from './services/ai.service.js';
import chatRouter from './routes/chat.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars
dotenv.config({ path: path.join(__dirname, '.env') });

// Connect to database
connectDB();

const app = express();



app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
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

const PORT = process.env.PORT || 5000;

const httpServer = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    initSocket(httpServer)
});

