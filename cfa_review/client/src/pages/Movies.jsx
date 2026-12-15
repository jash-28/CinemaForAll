import { useEffect, useMemo, useState } from "react";
import { getAllMovies } from "../services/movieService";
import "./Movies.css";

const SHORTLIST_KEY = "cinemaforall_voting_shortlist";
const VOTES_KEY = "cinemaforall_movie_votes";
const MY_VOTES_KEY = "cinemaforall_my_votes";

// Safely read saved data from localStorage.
function readLocalStorage(key, fallback) {
  try {
    const savedValue = localStorage.getItem(key);

    return savedValue ? JSON.parse(savedValue) : fallback;
  } catch (error) {
    console.error(`Could not read ${key} from localStorage:`, error);
    return fallback;
  }
}

// Support both MongoDB _id and ordinary id values.
function getMovieId(movie) {
  if (!movie) return "";

  const id = movie.id ?? movie._id;

  return id == null ? "" : String(id);
}

function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Restore the voting shortlist from this browser.
  const [votingMovies, setVotingMovies] = useState(() =>
    readLocalStorage(SHORTLIST_KEY, [])
  );

  // Restore vote counts from this browser.
  const [votes, setVotes] = useState(() =>
    readLocalStorage(VOTES_KEY, {})
  );

  // Restore the movies this browser has voted for.
  const [myVotes, setMyVotes] = useState(() =>
    readLocalStorage(MY_VOTES_KEY, [])
  );

  const [successMessage, setSuccessMessage] = useState("");

  // Load movies from the backend.
  const loadMovies = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllMovies();

      if (!Array.isArray(data)) {
        throw new Error(
          "The movies API did not return a valid movie list."
        );
      }

      setMovies(data);
    } catch (err) {
      console.error("Unable to load movies:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load movies. Please check whether your backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Load movies when the component first appears.
  useEffect(() => {
    loadMovies();
  }, []);

  // Save the shortlist.
  useEffect(() => {
    try {
      localStorage.setItem(
        SHORTLIST_KEY,
        JSON.stringify(votingMovies)
      );
    } catch (error) {
      console.error("Unable to save the voting shortlist:", error);
    }
  }, [votingMovies]);

  // Save vote counts.
  useEffect(() => {
    try {
      localStorage.setItem(VOTES_KEY, JSON.stringify(votes));
    } catch (error) {
      console.error("Unable to save votes:", error);
    }
  }, [votes]);

  // Save this browser's voting choices.
  useEffect(() => {
    try {
      localStorage.setItem(
        MY_VOTES_KEY,
        JSON.stringify(myVotes)
      );
    } catch (error) {
      console.error("Unable to save your voting choices:", error);
    }
  }, [myVotes]);

  // Get all available genres.
  const genres = useMemo(() => {
    const allGenres = movies.flatMap((movie) =>
      Array.isArray(movie.genres) ? movie.genres : []
    );

    const uniqueGenres = [...new Set(allGenres)];

    return [
      "All",
      ...uniqueGenres
        .filter((genre) => typeof genre === "string")
        .sort((a, b) => a.localeCompare(b)),
    ];
  }, [movies]);

  // Filter movies by search text and selected genre.
  const filteredMovies = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return movies.filter((movie) => {
      const title = String(movie.title || "").toLowerCase();
      const description = String(
        movie.description || ""
      ).toLowerCase();
      const language = String(
        movie.language || ""
      ).toLowerCase();

      const matchesSearch =
        normalizedSearch === "" ||
        title.includes(normalizedSearch) ||
        description.includes(normalizedSearch) ||
        language.includes(normalizedSearch);

      const movieGenres = Array.isArray(movie.genres)
        ? movie.genres
        : [];

      const matchesGenre =
        selectedGenre === "All" ||
        movieGenres.includes(selectedGenre);

      return matchesSearch && matchesGenre;
    });
  }, [movies, search, selectedGenre]);

  // Check whether a movie is already shortlisted.
  const isInShortlist = (movie) => {
    const movieId = getMovieId(movie);

    return votingMovies.some(
      (item) => getMovieId(item) === movieId
    );
  };

  const isInShortlistById = (movieId) => {
    const id = String(movieId);

    return votingMovies.some(
      (movie) => getMovieId(movie) === id
    );
  };

  // Find a movie by its ID.
  const findMovieById = (movieId) => {
    const id = String(movieId);

    return movies.find(
      (movie) => getMovieId(movie) === id
    );
  };

  // Get the vote count for a movie.
  const getVoteCount = (movieId) => {
    return Number(votes[String(movieId)] || 0);
  };

  // Calculate the total votes for shortlisted movies only.
  const totalVotes = useMemo(() => {
    return votingMovies.reduce(
      (total, movie) =>
        total + Number(votes[getMovieId(movie)] || 0),
      0
    );
  }, [votingMovies, votes]);

  // Find the movie or movies currently leading the vote.
  const highestVote = useMemo(() => {
    if (votingMovies.length === 0) {
      return 0;
    }

    return Math.max(
      ...votingMovies.map((movie) =>
        Number(votes[getMovieId(movie)] || 0)
      )
    );
  }, [votingMovies, votes]);

  const leadingMovies = useMemo(() => {
    if (highestVote === 0) {
      return [];
    }

    return votingMovies.filter(
      (movie) =>
        Number(votes[getMovieId(movie)] || 0) === highestVote
    );
  }, [votingMovies, votes, highestVote]);

  // Calculate each movie's share of the votes.
  const getVotePercentage = (movieId) => {
    if (totalVotes === 0) {
      return 0;
    }

    return Math.round(
      (getVoteCount(movieId) / totalVotes) * 100
    );
  };

  // Add a movie to the voting shortlist.
  const addToShortlist = (movie) => {
    const movieId = getMovieId(movie);

    if (!movieId) {
      setSuccessMessage(
        "This movie does not have a valid ID and cannot be shortlisted."
      );
      return;
    }

    if (isInShortlist(movie)) {
      setSuccessMessage(
        `${movie.title || "This movie"} is already in your shortlist.`
      );
      return;
    }

    setVotingMovies((previous) => [...previous, movie]);

    setSuccessMessage(
      `${movie.title || "Movie"} added to your voting shortlist.`
    );
  };

  // Remove a movie from the shortlist.
  const removeFromShortlist = (movieId) => {
    const id = String(movieId);
    const movie = findMovieById(id);

    setVotingMovies((previous) =>
      previous.filter(
        (item) => getMovieId(item) !== id
      )
    );

    setMyVotes((previous) =>
      previous.filter((votedId) => String(votedId) !== id)
    );

    setVotes((previous) => {
      const updatedVotes = { ...previous };
      delete updatedVotes[id];

      return updatedVotes;
    });

    setSuccessMessage(
      `${movie?.title || "Movie"} removed from your shortlist.`
    );
  };

  // Cast one vote for a shortlisted movie.
  const voteForMovie = (movieId) => {
    const id = String(movieId);

    if (!isInShortlistById(id)) {
      setSuccessMessage(
        "Add this movie to your shortlist before voting."
      );
      return;
    }

    if (myVotes.some((votedId) => String(votedId) === id)) {
      setSuccessMessage(
        "You have already voted for this movie."
      );
      return;
    }

    setVotes((previous) => ({
      ...previous,
      [id]: Number(previous[id] || 0) + 1,
    }));

    setMyVotes((previous) => [...previous, id]);

    const movie = findMovieById(id);

    setSuccessMessage(
      `Your vote for ${movie?.title || "this movie"} has been recorded.`
    );
  };

  // Withdraw a previously cast vote.
  const withdrawVote = (movieId) => {
    const id = String(movieId);

    const hasVoted = myVotes.some(
      (votedId) => String(votedId) === id
    );

    if (!hasVoted) {
      setSuccessMessage(
        "You have not voted for this movie."
      );
      return;
    }

    setVotes((previous) => ({
      ...previous,
      [id]: Math.max(
        0,
        Number(previous[id] || 0) - 1
      ),
    }));

    setMyVotes((previous) =>
      previous.filter(
        (votedId) => String(votedId) !== id
      )
    );

    const movie = findMovieById(id);

    setSuccessMessage(
      `Your vote for ${movie?.title || "this movie"} has been withdrawn.`
    );
  };

  // Loading screen.
  if (loading) {
    return (
      <main className="movies-page">
        <div className="movies-status">
          <div className="movies-spinner" />
          <h2>Loading movies...</h2>
          <p>
            Please wait while we fetch the available movies.
          </p>
        </div>
      </main>
    );
  }

  // Error screen.
  if (error) {
    return (
      <main className="movies-page">
        <section className="movies-status error-state">
          <div className="status-icon">⚠️</div>

          <h2>Something went wrong</h2>

          <p>{error}</p>

          <button
            type="button"
            className="movie-button primary-button"
            onClick={loadMovies}
            disabled={loading}
          >
            Try Again
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="movies-page">
      {/* Page heading */}
      <header className="movies-header">
        <div>
          <p className="movies-eyebrow">
            YOUR NEXT MOVIE NIGHT
          </p>

          <h1>Discover Movies</h1>

          <p className="movies-subtitle">
            Explore movies, create a shortlist, and vote for
            your group favourite.
          </p>
        </div>

        <button
          type="button"
          className="movie-button secondary-button"
          onClick={loadMovies}
          disabled={loading}
        >
          ↻ Refresh Movies
        </button>
      </header>

      {/* Success and status messages */}
      {successMessage && (
        <div className="movie-notice" role="status">
          <span>{successMessage}</span>

          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setSuccessMessage("")}
          >
            ×
          </button>
        </div>
      )}

      {/* Movie statistics */}
      <section className="movie-summary">
        <div className="summary-card">
          <span className="summary-icon">🎬</span>

          <div>
            <p>Available Movies</p>
            <strong>{movies.length}</strong>
          </div>
        </div>

        <div className="summary-card">
          <span className="summary-icon">📋</span>

          <div>
            <p>Shortlisted</p>
            <strong>{votingMovies.length}</strong>
          </div>
        </div>

        <div className="summary-card">
          <span className="summary-icon">🗳️</span>

          <div>
            <p>Total Votes</p>
            <strong>{totalVotes}</strong>
          </div>
        </div>
      </section>

      {/* Available movies */}
      <section className="movies-section">
        <div className="section-heading">
          <div>
            <h2>Available Movies</h2>

            <p>
              Search movies and choose the ones your group
              wants to consider.
            </p>
          </div>
        </div>

        {/* Search and genre filters */}
        <div className="movie-filters">
          <input
            type="search"
            className="movie-search"
            placeholder="Search by title, description, or language..."
            aria-label="Search movies"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          <select
            className="movie-genre-filter"
            aria-label="Filter movies by genre"
            value={selectedGenre}
            onChange={(event) =>
              setSelectedGenre(event.target.value)
            }
          >
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre === "All" ? "All Genres" : genre}
              </option>
            ))}
          </select>
        </div>

        {movies.length === 0 ? (
          <div className="movies-empty">
            <span>🎞️</span>
            <h3>No movies available</h3>

            <p>
              The backend returned an empty movie list.
              Add movies through your backend before continuing.
            </p>
          </div>
        ) : filteredMovies.length === 0 ? (
          <div className="movies-empty">
            <span>🔎</span>
            <h3>No matching movies</h3>

            <p>
              Try a different search term or choose another genre.
            </p>

            <button
              type="button"
              className="movie-button secondary-button"
              onClick={() => {
                setSearch("");
                setSelectedGenre("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="movies-grid">
            {filteredMovies.map((movie) => {
              const movieId = getMovieId(movie);
              const shortlisted = isInShortlist(movie);

              const movieGenres = Array.isArray(movie.genres)
                ? movie.genres
                : [];

              return (
                <article
                  className="movie-card"
                  key={movieId || movie.title}
                >
                  
{/* Movie Poster */}
<div className="movie-poster">
  <div className="poster-art">
    <span className="poster-brand">CINEMAFORALL ORIGINALS</span>
    <span className="poster-clapper">🎬</span>
    <h2>{movie.title}</h2>
    <div className="poster-divider" />
    <p>{movieGenres.join(" • ")}</p>
  </div>

  {movie.poster && (
    <img
      src={movie.poster}
      alt={`${movie.title} poster`}
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
  )}

  <span className="movie-rating">
    ★ {movie.rating ?? "N/A"}
  </span>
</div>


                  {/* Movie information */}
                  <div className="movie-card-content">
                    <h3>{movie.title || "Untitled Movie"}</h3>

                    <div className="movie-genres">
                      {movieGenres.map((genre) => (
                        <span key={genre}>{genre}</span>
                      ))}
                    </div>

                    <p className="movie-description">
                      {movie.description ||
                        "No description available."}
                    </p>

                    <div className="movie-meta">
                      <span>
                        🌐 {movie.language || "Not specified"}
                      </span>

                      <span>
                        ⏱️ {movie.duration ?? "N/A"} min
                      </span>

                      <span>
                        💰 Budget: {movie.budget ?? "N/A"}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="movie-card-actions">
                      <button
                        type="button"
                        className="movie-button secondary-button"
                        onClick={() => setSelectedMovie(movie)}
                      >
                        View Details
                      </button>

                      <button
                        type="button"
                        className={`movie-button ${
                          shortlisted
                            ? "added-button"
                            : "primary-button"
                        }`}
                        onClick={() => addToShortlist(movie)}
                        disabled={shortlisted}
                      >
                        {shortlisted
                          ? "✓ Added"
                          : "+ Add to Vote"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Voting shortlist */}
      <section className="voting-section">
        <div className="section-heading">
          <div>
            <p className="movies-eyebrow">
              MAKE THE DECISION TOGETHER
            </p>

            <h2>Movie Voting Shortlist</h2>

            <p>
              Vote for the movie you would like to watch.
              You can withdraw your vote later.
            </p>
          </div>
        </div>

        {votingMovies.length === 0 ? (
          <div className="movies-empty">
            <span>🗳️</span>

            <h3>Your shortlist is empty</h3>

            <p>
              Add movies from the available movies section
              to begin voting.
            </p>
          </div>
        ) : (
          <>
            {/* Leading movie or tie */}
            {leadingMovies.length > 0 && (
              <div className="leading-movie">
                <span className="leading-icon">🏆</span>

                <div>
                  <p>
                    {leadingMovies.length > 1
                      ? "Current tie"
                      : "Current leading movie"}
                  </p>

                  <strong>
                    {leadingMovies
                      .map((movie) => movie.title)
                      .join(" / ")}
                  </strong>

                  <span>
                    {highestVote}{" "}
                    {highestVote === 1 ? "vote" : "votes"}
                  </span>
                </div>
              </div>
            )}

            {/* Voting cards */}
            <div className="voting-list">
              {votingMovies.map((movie) => {
                const movieId = getMovieId(movie);
                const count = getVoteCount(movieId);
                const percentage = getVotePercentage(movieId);

                const hasVoted = myVotes.some(
                  (votedId) => String(votedId) === movieId
                );

                const movieGenres = Array.isArray(movie.genres)
                  ? movie.genres
                  : [];

                return (
                  <article
                    className="voting-card"
                    key={movieId}
                  >
                    <div className="voting-movie-info">
                      <div className="voting-poster">
                        {movie.poster ? (
                          <img
                            src={movie.poster}
                            alt={`${movie.title || "Movie"} poster`}
                            onError={(event) => {
                              event.currentTarget.style.display =
                                "none";
                            }}
                          />
                        ) : (
                          <span>🎬</span>
                        )}
                      </div>

                      <div className="voting-movie-text">
                        <h3>
                          {movie.title || "Untitled Movie"}
                        </h3>

                        <p>
                          {movieGenres.join(" • ") ||
                            "Genre not specified"}
                        </p>

                        <span>
                          {count} {count === 1 ? "vote" : "votes"}
                          {" · "}
                          {percentage}%
                        </span>
                      </div>
                    </div>

                    {/* Vote percentage bar */}
                    <div
                      className="vote-progress"
                      role="progressbar"
                      aria-label={`${movie.title || "Movie"} vote percentage`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={percentage}
                    >
                      <div
                        className="vote-progress-fill"
                        style={{
                          width: `${percentage}%`,
                        }}
                      />
                    </div>

                    {/* Voting actions */}
                    <div className="voting-actions">
                      <button
                        type="button"
                        className="movie-button primary-button"
                        onClick={() => voteForMovie(movieId)}
                        disabled={hasVoted}
                      >
                        {hasVoted ? "✓ Voted" : "Vote"}
                      </button>

                      {hasVoted && (
                        <button
                          type="button"
                          className="movie-button secondary-button"
                          onClick={() => withdrawVote(movieId)}
                        >
                          Withdraw Vote
                        </button>
                      )}

                      <button
                        type="button"
                        className="movie-button remove-button"
                        onClick={() =>
                          removeFromShortlist(movieId)
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="voting-disclaimer">
              Note: Votes and shortlist data are currently stored
              in this browser only. They are not shared between
              different users or devices.
            </p>
          </>
        )}
      </section>

      {/* Movie details modal */}
      {selectedMovie && (
        <div
          className="movie-modal-backdrop"
          onClick={() => setSelectedMovie(null)}
          role="presentation"
        >
          <section
            className="movie-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="movie-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedMovie(null)}
              aria-label="Close movie details"
            >
              ×
            </button>

            <p className="movies-eyebrow">
              MOVIE DETAILS
            </p>

            <h2 id="movie-modal-title">
              {selectedMovie.title || "Untitled Movie"}
            </h2>

            <div className="modal-rating">
              ★ {selectedMovie.rating ?? "N/A"} / 10
            </div>

            <p className="modal-description">
              {selectedMovie.description ||
                "No description available."}
            </p>

            <div className="modal-details-grid">
              <div>
                <span>Genres</span>

                <strong>
                  {Array.isArray(selectedMovie.genres) &&
                  selectedMovie.genres.length > 0
                    ? selectedMovie.genres.join(", ")
                    : "Not specified"}
                </strong>
              </div>

              <div>
                <span>Language</span>

                <strong>
                  {selectedMovie.language || "Not specified"}
                </strong>
              </div>

              <div>
                <span>Duration</span>

                <strong>
                  {selectedMovie.duration != null
                    ? `${selectedMovie.duration} minutes`
                    : "Not specified"}
                </strong>
              </div>

              <div>
                <span>Budget</span>

                <strong>
                  {selectedMovie.budget ?? "Not specified"}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="movie-button primary-button modal-add-button"
              onClick={() => {
                addToShortlist(selectedMovie);
                setSelectedMovie(null);
              }}
              disabled={isInShortlist(selectedMovie)}
            >
              {isInShortlist(selectedMovie)
                ? "Already in Shortlist"
                : "Add to Voting Shortlist"}
            </button>
          </section>
        </div>
      )}
    </main>
  );
}


export default Movies;

