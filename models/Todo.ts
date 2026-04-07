import mongoose, { Schema } from "mongoose";

const todoSchema = new Schema({
  id: String,
  text: String,
});

export default mongoose.model("Todo", todoSchema);
