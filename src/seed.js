import 'dotenv/config';
import mongoose from "mongoose";
import Product from "./modules/productModel.js";

const mockProducts = [
    { name: "Mechanical Keyboard", price: 129.99, quantity: 5 },
    { name: "Wireless Mouse", price: 49.99, quantity: 12 },
    { name: "USB-C Hub", price: 39.99, quantity: 8 },
];

async function seedDB() {
    try {
        await mongoose.connect("mongodb://localhost:27017/shopping_cart");

        await Product.deleteMany({});
        await Product.insertMany(mockProducts);
        console.log("Database seeded successfully");
    }
    catch (error) {
        console.error("Error seeding database:", error);
    }
}

seedDB();