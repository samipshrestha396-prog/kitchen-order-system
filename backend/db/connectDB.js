import mongoose, { Mongoose } from "mongoose";

async function connectDB() {
  try {
    const conn = await mongoose.connect(
      "mongodb://localhost:27017/projectStockManage",
    );
    console.log("mongodb connected at", conn.connection.host);
  } catch (err) {
    console.log(err.message);
    process.exit(1);
  }
}

export default connectDB;
