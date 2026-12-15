import { getMovieRecommendations } from "../services/compatibilityEngine.js";

// Temporary movie data for development
const movies = [
  {
    id: "movie-1",
    title: "Action Adventure",
    genres: ["Action", "Adventure"],
    language: "English",
    ticketPrice: 250,
  },
  {
    id: "movie-2",
    title: "Comedy Night",
    genres: ["Comedy", "Romance"],
    language: "Hindi",
    ticketPrice: 180,
  },
  {
    id: "movie-3",
    title: "Space Journey",
    genres: ["Sci-Fi", "Adventure"],
    language: "English",
    ticketPrice: 300,
  },
  {
    id: "movie-4",
    title: "Mystery Case",
    genres: ["Thriller", "Mystery"],
    language: "Hindi",
    ticketPrice: 220,
  },
];

export const getRecommendations = async (req, res) => {
  try {
    const { genres, languages, budget } = req.body;

    if (!Array.isArray(genres) || !Array.isArray(languages)) {
      return res.status(400).json({
        success: false,
        message: "Genres and languages must be arrays.",
      });
    }

    if (
      budget !== undefined &&
      (!Number.isFinite(Number(budget)) || Number(budget) < 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Budget must be a valid non-negative number.",
      });
    }

    const preferences = {
      genres,
      languages,
      budget: budget === undefined ? null : Number(budget),
    };

    const recommendations = getMovieRecommendations(
      movies,
      preferences
    );

    return res.status(200).json({
      success: true,
      count: recommendations.length,
      recommendations,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to generate movie recommendations.",
    });
  }
};