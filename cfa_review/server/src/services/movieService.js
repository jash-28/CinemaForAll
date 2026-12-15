import axios from "axios";

const API_URL = "http://localhost:5001/api/movies";

// Fetch all movies from the backend
export const getAllMovies = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch movies:",
      error.response?.data?.message || error.message
    );

    throw error;
  }
};

// Fetch a single movie by its ID
export const getMovieById = async (movieId) => {
  try {
    const response = await axios.get(`${API_URL}/${movieId}`);
    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch movie:",
      error.response?.data?.message || error.message
    );

    throw error;
  }
};