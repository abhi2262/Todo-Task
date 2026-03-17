import mongoose from "mongoose";

const dbConnect = async () => {
  const connect = await mongoose.connect("mongodb://localhost:27017/TodoApp");
  if (connect) {
    console.log("Database Connection Successfully...");
  }
};
export default dbConnect;