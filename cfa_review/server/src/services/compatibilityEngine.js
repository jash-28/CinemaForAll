// Calculate how well a movie matches a user's preferences
const calculateMovieScore = (movie, preferences) => {
  let score = 0;
  let totalWeight = 0;

  // Genre compatibility: 40%
  if (preferences.genres?.length > 0) {
    const matchingGenres = movie.genres.filter((genre) =>
      preferences.genres.some(
        (preferred) =>
          preferred.toLowerCase() === genre.toLowerCase()
      )
    );

    score +=
      (matchingGenres.length / preferences.genres.length) * 40;

    totalWeight += 40;
  }

  // Language compatibility: 30%
  if (preferences.languages?.length > 0) {
    const languageMatches = preferences.languages.some(
      (language) =>
        language.toLowerCase() === movie.language.toLowerCase()
    );

    score += languageMatches ? 30 : 0;
    totalWeight += 30;
  }

  // Budget compatibility: 30%
  if (preferences.budget != null && movie.ticketPrice != null) {
    score += movie.ticketPrice <= preferences.budget ? 30 : 0;
    totalWeight += 30;
  }

  return totalWeight === 0
    ? 0
    : Math.round((score / totalWeight) * 100);
};

// Rank movies according to their compatibility scores
export const getMovieRecommendations = (movies, preferences) => {
  return movies
    .map((movie) => ({
      ...movie,
      compatibilityScore: calculateMovieScore(movie, preferences),
    }))
    .sort(
      (movieA, movieB) =>
        movieB.compatibilityScore - movieA.compatibilityScore
    );
};