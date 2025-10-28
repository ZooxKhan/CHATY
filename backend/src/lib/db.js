import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
  try {
    const MONGO_URI = ENV.MONGO_URI;
    if (!MONGO_URI) {
      throw new Error("MONGO_URI is not set in environment variables");
    }

    console.log("Attempting to connect to MongoDB...");
    
    const conn = await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    });
    
    console.log("✅ MONGODB CONNECTED:", conn.connection.host);
    console.log("✅ Database Name:", conn.connection.name);
    
  } catch (error) {
    console.error("❌ Error connecting to MONGODB:");
    console.error("Error details:", error.message);
    
    if (error.name === 'MongoNetworkError') {
      console.error("Network error - check your internet connection and IP whitelist");
    }
    
    process.exit(1);
  }
};