import Redis from 'ioredis';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load env vars since imports are hoisted and this file runs before index.js's dotenv.config().
// Resolve relative to this file so it works regardless of the working directory.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const redis=new Redis({
    host:process.env.REDIS_HOST,
    port:Number(process.env.REDIS_PORT),
    password:process.env.REDIS_PASSWORD
})

redis.on("connect",()=>{
    console.log('Server is connected to redis')
})

redis.on('error',(error)=>{
    console.log(error)
})

export default redis;