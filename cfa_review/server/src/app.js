import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import groupRoutes from "./routes/groupRoutes.js";
import preferenceRoutes from "./routes/preferenceRoutes.js";
import matchingRoutes from "./routes/matchingRoutes.js";
import movieRoutes from "./routes/movieRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import connectDB from "./config/db.js";
const app = express();
let dbConnectionPromise;

app.use(async (req, res, next) => {
  try {
    if (!dbConnectionPromise) {
      dbConnectionPromise = connectDB().catch((error) => {
        dbConnectionPromise = null;
        throw error;
      });
    }

    await dbConnectionPromise;
    next();
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    res.status(503).json({
      success: false,
      message: "Database connection unavailable",
    });
  }
});
const allowedOrigins = ("https://client-lovat-two-11.vercel.app")
  .split(",").map((origin) => origin.trim()).filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error(`CORS blocked origin: ${origin}`));
  },
  credentials: true,
}));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

app.get("/", (_req, res) => res.json({ success: true, message: "Welcome to CinemaForAll API" }));
app.get("/api/health", (_req, res) => res.json({ success: true, status: "ok", message: "CinemaForAll backend is working" }));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/preferences", preferenceRoutes);
app.use("/api/matching", matchingRoutes);
app.use("/api/movies", movieRoutes);

app.use((req, res) => res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` }));
app.use(errorMiddleware);
export default app;
