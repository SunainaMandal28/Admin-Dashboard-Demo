import mongoose from "mongoose";

let isConnected = false;

export const connectToDB = async () => {
  try {
    if (isConnected) return;

    const db = await mongoose.connect(process.env.MONGO_URI);
    isConnected = db.connections[0].readyState;
  } catch (error) {
    console.log(error);
    throw new Error("MongoDB connection failed");
  }
};
