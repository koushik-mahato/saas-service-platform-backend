import mongoose from "mongoose";
import { env } from "./env";



export const connectDB = async (): Promise<void> => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("✅ MongoDB connected");
    });

    mongoose.connection.on("error", (err: Error) => {
      console.error("❌ MongoDB connection error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("⚠️ MongoDB disconnected");
    });

    await mongoose.connect(env.MONGO_URI as string);
  } catch (error) {
    console.error(
      "❌ Failed to connect MongoDB:",
      error instanceof Error ? error.message : String(error)
    );
    process.exit(1);
  }
};
