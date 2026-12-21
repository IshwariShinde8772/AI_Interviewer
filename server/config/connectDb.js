
import mongoose from "mongoose";

const connectDb = async () => {
    try {
        const mongoUrl = process.env.MONGO_URL;

        if (!mongoUrl) {
            throw new Error("MONGO_URL is missing from .env file");
        }

        await mongoose.connect(mongoUrl);

        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.error("Database connection failed:", error.message);
        throw error;
    }
};

export default connectDb;
