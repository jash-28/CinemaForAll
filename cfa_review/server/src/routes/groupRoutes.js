import express from "express";

import {
  createGroup,
  getMyGroups,
  joinGroup,
  getGroupById,
} from "../controllers/groupController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create a movie group
router.post("/", protect, createGroup);

// Get the logged-in user's groups
router.get("/my-groups", protect, getMyGroups);

// Join a group using an invitation code
router.post("/join", protect, joinGroup);

// Get details of a specific group
router.get("/:groupId", protect, getGroupById);

export default router;