
import "./Home.css";
import Trailers from "./Trailers.jsx";

// FEATURED MOVIES
const featuredMovies = [
  {
    id: "movie-1",
    title: "Action Adventure",
    genre: "Adventure",
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600",
  },
  {
    id: "movie-2",
    title: "Comedy Night",
    genre: "Comedy",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
  },
  {
    id: "movie-3",
    title: "Space Journey",
    genre: "Sci-Fi",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
  },
];

// TRAILER DATA
const trailers = [
  {
    id: 1,
    title: "Predator: Badlands | Official Trailer",
    image: "/images/predator.jpg",
    genre: "Horror, Adventure",
    duration: "1h 30m",
    year: "2026",
    description:
      "Predator: Badlands is a futuristic sci-fi action movie where a young Predator named Dek is sent to a dangerous alien planet filled with deadly creatures and enemies. The Predator becomes the hunted instead of the hunter.",
    videoUrl: "YOUR_PREDATOR_YOUTUBE_LINK",
  },
  {
    id: 2,
    title: "BHOOTH BANGLA",
    image: "/images/bhoot-bangla.jpg",
    genre: "Horror, Comedy",
    duration: "2h 10m",
    year: "2026",
    description:
      "An entertaining horror comedy adventure filled with unexpected twists, spooky moments and laughter.",
    videoUrl: "YOUR_BHOOTH_BANGLA_YOUTUBE_LINK",
  },
  {
    id: 3,
    title: "Pati Patni Aur Woh Do",
    image: "/images/pati-patni.jpg",
    genre: "Comedy",
    duration: "2h",
    year: "2026",
    description:
      "A fun-filled comedy entertainer bringing hilarious situations, relationships and unexpected surprises.",
    videoUrl: "YOUR_PATI_PATNI_YOUTUBE_LINK",
  },
];

// CINEMA NEWS
const news = [
  {
    category: "Exclusive",
    title: "Director Reveals Secrets Behind the Latest Blockbuster",
    description:
      "A closer look at the filmmaking, performances and creative vision behind the latest cinematic experience.",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600",
  },
  {
    category: "Behind The Scenes",
    title: "Inside the World of Modern Filmmaking",
    description:
      "Discover how filmmakers bring extraordinary stories to life.",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
  },
  {
    category: "Technology",
    title: "How Technology Is Transforming Cinema",
    description:
      "Explore the latest innovations changing the movie experience.",
    image:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600",
  },
];

function Home({ onNavigate = () => {} }) {
  return (
    <main className="home-page">

      {/* ================= HERO SECTION ================= */}

      <section className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">

            <h1 className="hero-title">
              Ocean's Legacy
            </h1>

            <p className="hero-description">
              An epic adventure beneath the waves. Explore the mysteries of
              the deep ocean and discover treasures beyond imagination in
              this breathtaking cinematic experience.
            </p>

            <div className="hero-rating">
              <span className="outline-stars">☆☆☆☆☆</span>
              <strong>4.8/5</strong>
              <span className="hero-separator">|</span>
              <span className="hero-genres">
                Adventure · Fantasy · Drama
              </span>
            </div>

            <div className="hero-actions">

              <button
                className="hero-primary"
                onClick={() => onNavigate("movies")}
              >
                🎟 Book Movies
              </button>

              <button
                className="hero-secondary"
                onClick={() =>
                  document.getElementById("featured")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                ⓘ More Info
              </button>

            </div>

          </div>
        </div>
      </section>

      {/* ================= FEATURED MOVIES ================= */}

      <section className="featured-section" id="featured">

        <div className="featured-container">

          <h2 className="featured-title">
            Featured Movies
          </h2>

          <div className="featured-movies-grid">

            {featuredMovies.map((movie) => (

              <div className="featured-movie-item" key={movie.id}>

                <img
                  src={movie.image}
                  alt={movie.title}
                  className="featured-poster"
                />

                <div className="featured-movie-name">
                  <span className="movie-ticket-icon">♧</span>
                  <h3>{movie.title}</h3>
                </div>

                <p className="featured-movie-genre">
                  {movie.genre}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= LATEST TRAILERS ================= */}

      <Trailers
        trailers={trailers}
        onExplore={() => onNavigate("movies")}
      />

      {/* ================= CINENEWS ================= */}

      <section className="news-section">

        <div className="news-heading">

          <div>
            <h2>
              CINE<span>NEWS</span>
            </h2>
            <p>Latest · Curated · Cinematic</p>
          </div>

          <span className="news-badge">
            ✦ Cinema Stories
          </span>

        </div>

        {/* NEWS TICKER */}

        <div className="news-ticker">
          <strong>FEATURED</strong>

          <span>
            Discover the latest stories, filmmaking insights and
            everything happening in the world of cinema.
          </span>
        </div>

        {/* NEWS GRID */}

        <div className="news-grid">

          <div className="main-news">

            <img
              src={news[0].image}
              alt={news[0].title}
            />

            <div className="main-news-overlay">
              <span>{news[0].category}</span>
              <h2>{news[0].title}</h2>
              <p>{news[0].description}</p>
            </div>

          </div>

          <div className="side-news">

            {news.slice(1).map((item) => (

              <article className="side-news-card" key={item.title}>

                <img
                  src={item.image}
                  alt={item.title}
                />

                <div>
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

              </article>

            ))}

          </div>

        </div>

        {/* NEWSLETTER */}

        <div className="newsletter">

          <div>
            <span className="section-label">
              STAY IN THE LOOP
            </span>

            <h2>Join the CinemaForAll Community</h2>

            <p>
              Stay updated with movie releases, cinematic stories
              and exciting movie nights.
            </p>
          </div>

          <button onClick={() => onNavigate("movies")}>
            Explore Cinema →
          </button>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="home-footer" id="contact">

        <div className="footer-grid">

          <div className="footer-about">

            <h2>
              🎬 Cinema<span>ForAll</span>
            </h2>

            <p>
              Bringing movie lovers together.
              Discover movies, plan group outings and
              make every movie night memorable.
            </p>

          </div>

          <div>
            <h3>EXPLORE</h3>

            <button onClick={() => onNavigate("home")}>
              Home
            </button>

            <button onClick={() => onNavigate("movies")}>
              Movies
            </button>

            <button onClick={() => onNavigate("groups")}>
              My Groups
            </button>
          </div>

          <div>
            <h3>YOUR MOVIE NIGHT</h3>

            <button onClick={() => onNavigate("movies")}>
              Discover Movies
            </button>

            <button onClick={() => onNavigate("groups")}>
              Create a Group
            </button>

            <button onClick={() => onNavigate("groups")}>
              Group Planning
            </button>
          </div>

          <div>
            <h3>CONTACT</h3>
            <p>Made for movie lovers.</p>
            <p>India</p>
          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} CinemaForAll. All rights reserved.
          </p>

          <p>
            Made with ♥ for movie lovers.
          </p>

        </div>

      </footer>

    </main>
  );
}

export default Home;
