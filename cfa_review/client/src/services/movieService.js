import api from "./api.js";
export const getAllMovies = async () => {
  const { data } = await api.get("/movies");
  if (Array.isArray(data?.movies)) return data.movies;
  if (Array.isArray(data)) return data;
  throw new Error("The movies API returned an unexpected response.");
};
export const getMovieById = async (movieId) => (await api.get(`/movies/${encodeURIComponent(movieId)}`)).data?.movie;
