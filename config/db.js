import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://simbamandi_db_user:S418pyTydJNlFPme@cluster0.gtml0ti.mongodb.net/",
            { dbName: "todo-manager-api" }
        );
        console.log("MongoDB connected successfully!")
    } catch (error) {
        console.log("MongoDB connection error: ", error.message);
        process.exit(1);
    }
}

export default connectDB;

