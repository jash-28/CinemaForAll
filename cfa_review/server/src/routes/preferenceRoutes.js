import express from "express";

import {
  savePreferences,
  getMyPreferences,
} from "../controllers/preferenceController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Save or update movie preferences
router.post("/", protect, savePreferences);

// Get preferences for a specific group
router.get("/:groupId", protect, getMyPreferences);

export default router;