import mongoose from "mongoose";
//userSchema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});
//user Model
export const userModel = mongoose.model("user", userSchema);

//todo model

const todoSchema = new mongoose.Schema({
  name: String,
  status: String,
});

export const todoModel = mongoose.model("todos", todoSchema);
