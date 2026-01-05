import dotenv from "dotenv";
dotenv.config(); // 👈 MUST be on top
import mongoose from "mongoose";

// const URI = "mongodb://127.0.0.1:27017/mern_admin";
 const URI = process.env.MONGODB_URI

const connectDb = async () => {
          try {
                    await mongoose.connect(URI);
                    console.log("connection successful to db ")
          } catch (error) {
                    console.error(" database connections failed");
                    process.exit(0);

          }
}
export default connectDb;
