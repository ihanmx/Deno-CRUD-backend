import mongoose from "mongoose";
const MONGO_URI = Deno.env.get("MONGO_URI");

export async function connectDB() {
  if (!MONGO_URI) throw new Error("MONGO_URI is not set in .env");
  await mongoose.connect(MONGO_URI);
  console.log("MongoDB connected");
}
