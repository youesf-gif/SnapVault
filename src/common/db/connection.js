import mongoose from "mongoose";
import { DB_NAME, DB_URL } from "../config/config.js";

export async function connectDB() {
    try {
        await mongoose.connect(DB_URL, { dbName: DB_NAME });
        console.log("DB Connection Successfully");
    } catch (error) {
        console.log("DB Connection Failed", error);
        await mongoose.disconnect();
        process.exit(1);
    }
}
