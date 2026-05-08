import mongoose from "mongoose";

const connectDB = async ()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/Crud_Database")
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}

export default connectDB;