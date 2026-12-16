import Redis from 'ioredis';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load env vars since imports are hoisted and this file runs before index.js's dotenv.config().
// Resolve relative to this file so it works regardless of the working directory.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '..', '.env') });

// Without a configured host ioredis would silently target localhost and stall
// every command, so expose a no-op client instead.
const stub = {
    get: async () => null,
    set: async () => 'OK',
    on: () => {},
    disconnect: () => {},
};

let redis = stub;

if (process.env.REDIS_HOST) {
    redis = new Redis({
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT),
        password: process.env.REDIS_PASSWORD,
        tls: process.env.REDIS_TLS === 'true' ? {} : undefined,
        connectTimeout: 3000,
        // Reject commands quickly instead of retrying for ~40s per request.
        maxRetriesPerRequest: 1,
        enableOfflineQueue: false,
        retryStrategy: (times) => (times > 5 ? null : Math.min(times * 200, 1000)),
    });

    redis.on("connect",()=>{
        console.log('Server is connected to redis')
    })

    redis.on('error',(error)=>{
        console.log(error.message)
    })
}

export default redis;