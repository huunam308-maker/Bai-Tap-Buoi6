import mongoose from "mongoose";

async function connect() {
    if (!process.env.MONGODB_URI) {
        throw new Error("Thiếu MONGODB_URI");
    }

    await mongoose.connect(process.env.MONGODB_URI);
}

export { connect };