
import mongoose from "mongoose";
import Product from "./app/products/products.schema";
import dotenv from "dotenv";

dotenv.config({ path: "./.env.local" });

const seedProducts = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is not defined");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for seeding...");

        // Clear existing products
        await Product.deleteMany({});
        console.log("Existing products cleared.");

        // Dummy Products
        // Note: owner field is optional in schema (ref: "user"), 
        // if authentication requires it, you might need to create a dummy user first or fetch one.
        // For now, checks schema: it is defined as ObjectId ref "user".
        // Depending on strictness, it might be okay to be undefined or we can create a fake Id.
        // However, in the refactor I saw, `owner` was kept.
        // Let's create a dummy ID, or leave it if the application logic allows.
        // Looking at schema: owner: { type: ObjectId, ref: "user"} -> not required explicitly in schema definition (no required: true)
        
        const products = [
             {
                name: "Wireless Headphones",
                price: 99.99,
                quantity: 50,
                available: "stock",
            },
            {
                name: "Mechanical Keyboard",
                price: 149.50,
                quantity: 20,
                available: "stock",
            },
            {
                name: "Gaming Mouse",
                price: 59.99,
                quantity: 35,
                available: "stock",
            },
            {
                name: "USB-C Hub",
                price: 29.99,
                quantity: 100,
                available: "stock",
            },
            {
                name: "4K Monitor",
                price: 399.00,
                quantity: 10,
                available: "stock",
            },
             {
                name: "Laptop Stand",
                price: 24.99,
                quantity: 0,
                available: "out_of_stock",
            },
        ];

        await Product.insertMany(products);
        console.log(`Seeded ${products.length} products successfully.`);

        await mongoose.disconnect();
        console.log("Disconnected from MongoDB.");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
};

seedProducts();
