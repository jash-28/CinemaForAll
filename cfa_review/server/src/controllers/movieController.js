const movies = [
  {
    id: "movie-1",
    title: "Action Adventure",
    genres: ["Action", "Adventure"],
    language: "English",
    budget: 250,
    ticketPrice: 250,
    rating: 8.2,
    duration: 140,
    description: "An action-packed adventure full of unexpected challenges.",
    poster: "",
  },
  {
    id: "movie-2",
    title: "Comedy Night",
    genres: ["Comedy", "Romance"],
    language: "Hindi",
    budget: 180,
    ticketPrice: 180,
    rating: 7.8,
    duration: 120,
    description: "A lighthearted romantic comedy.",
    poster: "",
  },
  {
    id: "movie-3",
    title: "Space Journey",
    genres: ["Sci-Fi", "Adventure"],
    language: "English",
    budget: 300,
    ticketPrice: 300,
    rating: 8.5,
    duration: 150,
    description: "An exciting journey through the mysteries of space.",
    poster: "",
  },
  {
    id: "movie-4",
    title: "Mystery Case",
    genres: ["Thriller", "Mystery"],
    language: "Hindi",
    budget: 220,
    ticketPrice: 220,
    rating: 8.0,
    duration: 130,
    description: "A gripping mystery with unexpected twists.",
    poster: "",
  },
];

export const getAllMovies = (req, res) => {
  res.status(200).json({
    success: true,
    count: movies.length,
    movies,
  });
};

export const getMovieById = (req, res) => {
  const movie = movies.find((item) => item.id === req.params.movieId);

  if (!movie) {
    return res.status(404).json({
      success: false,
      message: "Movie not found.",
    });
  }

  res.status(200).json({
    success: true,
    movie,
  });
};