import express from "express";
import {
  getAllMovies,
  getMovieById,
} from "../controllers/movieController.js";

const router = express.Router();

// Get all movies
router.get("/", getAllMovies);

// Get a movie by ID
router.get("/:movieId", getMovieById);

export default router;