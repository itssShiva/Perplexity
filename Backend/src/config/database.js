import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        if (process.env.VERCEL) {
            // Never call process.exit on Vercel: it kills the function instance
            // and fails every in-flight request. Retry after a short delay instead.
            setTimeout(connectDB, 5000);
            return;
        }
        process.exit(1);
    }
};

export default connectDB;
