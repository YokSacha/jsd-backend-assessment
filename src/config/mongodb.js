import mongoose from "mongoose";

export const connectDB = async () => {
    const uri = process.env.MONGODB_URI;

    try {
        await mongoose.connect(uri, { dbName: "API-assessment-products" });
        console.log("Mongodb is connected! 🌎✔");
    } catch (err) {
        console.error(`connected fail ⛔: ${err}`);
        throw err;
    }
};