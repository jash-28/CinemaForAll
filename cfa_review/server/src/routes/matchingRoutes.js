import express from "express";
import { getRecommendations } from "../controllers/matchingController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get movie recommendations
router.post("/recommendations", protect, getRecommendations);

export default router;