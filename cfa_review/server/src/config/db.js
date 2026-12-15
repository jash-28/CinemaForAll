import mongoose from "mongoose";

const connectDB = async () => {
  const uri = "mongodb+srv://jashaggarwal28_db_user:8E6yPGcZuturXFHx@cluster0.vjexz4l.mongodb.net/";
  if (!uri) throw new Error("MONGO_URI is missing. Add it to server/.env.");
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must be set to a random value of at least 32 characters.");
  }
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 15000 });
  console.log(`MongoDB connected to database: ${mongoose.connection.name}`);
};

export default connectDB;
