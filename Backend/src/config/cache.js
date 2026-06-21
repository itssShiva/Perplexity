import Redis from 'ioredis';
import dotenv from 'dotenv';

// Load env vars since imports are hoisted and this file runs before index.js's dotenv.config()
dotenv.config({ path: './src/.env' });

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