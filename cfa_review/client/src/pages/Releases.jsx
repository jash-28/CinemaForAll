
import "./Releases.css";

const upcomingMovies = [
  {
    id: 1,
    title: "Black Adam",
    genre: "Action",
    image:
      "https://image.tmdb.org/t/p/w500/pFlaoHTZeyNkG83vxsAJiGzfSsa.jpg",
    tag: "ACTION RELEASE",
  },
  {
    id: 2,
    title: "The Taj Story",
    genre: "Adventure",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=500",
    tag: "DRAMA RELEASE",
  },
  {
    id: 3,
    title: "Pati Patni and Wo Do",
    genre: "Comedy",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500",
    tag: "COMEDY RELEASE",
  },
  {
    id: 4,
    title: "Daadi Ki Shaadi",
    genre: "Comedy",
    image:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500",
    tag: "FAMILY RELEASE",
  },
];

function Releases() {
  return (
    <div className="releases-page">

      {/* RELEASES HEADING */}

      <section className="releases-section">

        <div className="releases-heading">
          <span className="releases-eyebrow">
            WHAT'S COMING TO CINEMAFORALL
          </span>

          <h1>
            RELEASES <span>SOON</span>
          </h1>

          <p>
            Latest Movies • Now Showing
          </p>

          <div className="heading-line"></div>
        </div>

        {/* MOVIE POSTERS */}

        <div className="release-movies">

          {upcomingMovies.map((movie) => (
            <div className="release-card" key={movie.id}>

              <div className="release-poster">

                <img
                  src={movie.image}
                  alt={movie.title}
                  loading="lazy"
                />

                <div className="poster-overlay"></div>

                <span className="poster-tag">
                  {movie.tag}
                </span>

              </div>

              <h3>{movie.title}</h3>

              <p>{movie.genre}</p>

            </div>
          ))}

        </div>

      </section>

      {/* FOOTER */}

      <footer className="cinema-footer" id="contact">

        <div className="footer-main">

          {/* BRAND */}

          <div className="footer-brand-section">

            <div className="footer-logo-icon">
              🎬
            </div>

            <h2>
              <span>Cine</span>ForAll
            </h2>

            <p>
              Experience the dark side of cinema with
              the latest movies, reviews, and exclusive
              content.
            </p>

            <div className="footer-socials">
              <a href="#contact">▦</a>
              <a href="#contact">☆</a>
              <a href="#contact">♧</a>
              <a href="#contact">▣</a>
            </div>

          </div>

          {/* EXPLORE */}

          <div className="footer-column">

            <h3>● &nbsp; Explore</h3>

            <a href="#top">Home</a>
            <a href="#top">Movies</a>
            <a href="#top">Releases</a>
            <a href="#contact">Contact</a>
            <a href="#top">Login</a>

          </div>

          {/* GENRES */}

          <div className="footer-column">

            <h3>● &nbsp; Genres</h3>

            <a href="#top">Horror</a>
            <a href="#top">Thriller</a>
            <a href="#top">Action</a>
            <a href="#top">Drama</a>
            <a href="#top">Comedy</a>

          </div>

          {/* CONTACT */}

          <div className="footer-column footer-contact">

            <h3>● &nbsp; Contact Us</h3>

            <div className="contact-item">
              <span>✉</span>
              <p>contact@cinemaforall.com</p>
            </div>

            <div className="contact-item">
              <span>☎</span>
              <p>+91 0000000000</p>
            </div>

            <div className="contact-item">
              <span>⌖</span>
              <p>India</p>
            </div>

          </div>

        </div>

        {/* FOOTER DIVIDER */}

        <div className="footer-divider">
          <span>▦</span>
        </div>

        {/* COPYRIGHT */}

        <div className="footer-bottom">

          <p>
            Designed By <strong>CinemaForAll Team</strong>
          </p>

          <div className="footer-policies">
            <a href="#contact">Privacy Policy</a>
            <a href="#contact">Terms of Service</a>
            <a href="#contact">Cookie Policy</a>
          </div>

        </div>

      </footer>

    </div>
  );
}

export default Releases;
